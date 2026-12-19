import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please call or WhatsApp us." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const get = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  if (get("company", 100)) return NextResponse.json({ ok: true }); // honeypot

  const name = get("name", 80);
  const phone = get("phone", 20);
  const email = get("email", 120);
  const interest = get("interest", 60);
  const message = get("message", 2000);
  const plan = get("plan", 600);
  if (name.length < 2 || !/^[0-9+\-\s]{10,15}$/.test(phone)) {
    return NextResponse.json({ error: "Please enter your name and a valid phone number." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP is not configured");
    return NextResponse.json({ error: "Our form is temporarily unavailable. Please call or WhatsApp us." }, { status: 503 });
  }

  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  const rows = [["Name", name], ["Phone", phone], ["Email", email || "-"], ["Interested in", interest || "-"], ["Message", message || "-"], ...(plan ? [["Plan from website", plan]] : [])];

  try {
    await transport.sendMail({
      from: `"Fiduciary Capital Website" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: email || undefined,
      subject: `New enquiry: ${name} (${interest || "General"})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:sans-serif;color:#0078bc">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#566476;vertical-align:top"><b>${k}</b></td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join("")}</table>`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed", err);
    return NextResponse.json({ error: "We couldn't send your message. Please call or WhatsApp us." }, { status: 502 });
  }
}
