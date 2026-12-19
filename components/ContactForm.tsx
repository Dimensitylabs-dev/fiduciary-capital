"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const interests = ["Mutual funds / SIP", "Retirement planning", "Child education", "Insurance", "Tax planning", "PMS / AIF / SIF", "Other"];

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE === "1") {
        await new Promise((r) => setTimeout(r, 900));
      } else {
        const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Something went wrong. Please call or WhatsApp us.");
      }
      setState("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  const field = "w-full border-b border-line bg-transparent px-0 py-3.5 text-sm outline-none transition-colors placeholder:text-[var(--muted)]/70 focus:border-brand-500";

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        {state === "sent" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
            <span className="grid size-16 place-items-center rounded-full bg-brand-500 text-white">
              <CheckCircle2 className="size-8" />
            </span>
            <h3 className="display mt-6 text-3xl">Thank you. We have your message.</h3>
            <p className="text-muted mt-2 max-w-sm">Our team will call you back within one working day. For anything urgent, WhatsApp us anytime.</p>
            <button type="button" onClick={() => setState("idle")} className="mt-6 text-sm font-semibold text-brand-600 hover:underline">Send another message</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <h2 className="display text-3xl">Send us a message</h2>
              <p className="text-muted mt-1 text-sm">We reply within one working day.</p>
            </div>
            <label className="grid gap-1.5 text-sm font-medium">
              Full name
              <input name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Phone
              <input name="phone" required type="tel" pattern="[0-9+\-\s]{10,15}" autoComplete="tel" placeholder="+91" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Email
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
            </label>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-medium">I&apos;m interested in</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((i, idx) => (
                  <label key={i} className="cursor-pointer">
                    <input type="radio" name="interest" value={i} defaultChecked={idx === 0} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-line px-3.5 py-2 text-xs font-semibold transition-all peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white hover:border-brand-400">
                      {i}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Message
              <textarea name="message" rows={4} maxLength={2000} placeholder="Tell us a little about your goals" className={field} />
            </label>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <label className="text-muted flex items-start gap-2 text-xs sm:col-span-2">
              <input type="checkbox" required className="mt-0.5 accent-brand-600" />
              I agree to be contacted by Fiduciary Capital by phone, WhatsApp or email about my enquiry.
            </label>
            {state === "error" && <p className="text-sm font-medium text-rose-600 dark:text-rose-300 sm:col-span-2">{error}</p>}
            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-400 disabled:opacity-70 sm:col-span-2"
            >
              {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {state === "sending" ? "Sending..." : "Request a call back"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
