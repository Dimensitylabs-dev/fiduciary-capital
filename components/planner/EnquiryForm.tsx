"use client";

import { AnimatePresence, motion } from "motion/react";
import { LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Arrow, buttonStyles } from "../ui/Button";

const interests = ["Mutual funds and SIP", "Goal planning", "Retirement", "Insurance", "Tax planning", "PMS, AIF or SIF", "Something else"];

/** Used on the contact page, and by the planner with the visitor's plan attached. */
export function EnquiryForm({ plan, title, cta = "Request a call" }: { plan?: string; title?: string; cta?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), ...(plan ? { plan, interest: "Goal planning" } : {}) };
    setState("sending");
    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE === "1") throw new Error("This preview copy cannot send messages. Please call or WhatsApp us.");
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Your message was not sent. Please call or WhatsApp us.");
      setState("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof TypeError ? "You seem to be offline. Check your connection and try again." : (err as Error).message);
      setState("error");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state === "sent" ? (
        <motion.div key="sent" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[28px] border border-mint-strong bg-mint p-9">
          <svg aria-hidden width="56" height="56" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="27" fill="#0a7a50" /><path className="tick" d="M17 29l8 8 14-17" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
          <h2 className="title-md mt-6">{plan ? "Your plan has been sent" : "Your request has been sent"}</h2>
          <p className="mt-2 text-muted">We will call you back on the number you gave us.</p>
          <button type="button" onClick={() => setState("idle")} className="text-link mt-6">Send another</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="grid content-start gap-5.5 sm:grid-cols-2">
          {title && <h2 className="title-sub sm:col-span-2">{title}</h2>}
          <label className="grid content-start gap-2 font-medium">Full name<input name="name" required minLength={2} maxLength={80} autoComplete="name" className="field" /></label>
          <label className="grid content-start gap-2 font-medium">Phone<input name="phone" type="tel" required pattern="[0-9+\-\s]{10,15}" title="Enter 10 to 15 digits" autoComplete="tel" className="field" /></label>
          {!plan && <label className="grid content-start gap-2 font-medium sm:col-span-2"><span>Email <span className="font-normal text-muted">(optional)</span></span><input name="email" type="email" maxLength={120} autoComplete="email" className="field" /></label>}
          {!plan && (
            <>
              <label className="grid content-start gap-2 font-medium sm:col-span-2">What is it about?
                <select name="interest" className="field">{interests.map((i) => <option key={i}>{i}</option>)}</select>
              </label>
              <label className="grid content-start gap-2 font-medium sm:col-span-2"><span>Message <span className="font-normal text-muted">(optional)</span></span><textarea name="message" rows={4} maxLength={2000} className="field" /></label>
            </>
          )}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <label className="flex items-start gap-3 text-base text-muted sm:col-span-2">
            <input type="checkbox" required className="mt-1 size-5 shrink-0 accent-[var(--brand-fill)]" />
            {site.name} may contact me by phone, WhatsApp or email about this enquiry.
          </label>
          {state === "error" && (
            <p role="alert" className="text-danger sm:col-span-2">{error} <a className="underline" href={whatsappLink(plan ? `Hello, I would like to discuss this plan. ${plan}` : "Hello, I would like to talk about investing.")} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></p>
          )}
          <button type="submit" disabled={state === "sending"} className={`${buttonStyles.primary} disabled:opacity-70 sm:col-span-2 sm:justify-self-start`}>
            {state === "sending" && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
            {state === "sending" ? "Sending" : <>{cta}<Arrow /></>}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
