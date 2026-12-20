"use client";
import { CONTACT } from "@/lib/site";

export default function ContactForm() {
  return (
    <form className="f" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const m = `Hello Fiduciary Capital, I'm ${f.get("n")} (${f.get("p")}). I'd like a call about: ${f.get("g")}.`;
      window.open(CONTACT.wa + "?text=" + encodeURIComponent(m), "_blank", "noopener");
    }}>
      <label>Name<input name="n" required autoComplete="name" /></label>
      <label>Mobile number<input name="p" required inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,15}" /></label>
      <label>I want help with
        <select name="g">
          <option>Starting a SIP</option><option>Retirement planning</option><option>Child education / wedding</option>
          <option>PMS / AIF / SIF</option><option>Insurance</option><option>Tax planning</option><option>Something else</option>
        </select>
      </label>
      <button className="btn" type="submit">Send via WhatsApp</button>
    </form>
  );
}
