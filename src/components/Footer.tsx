import Image from "next/image";
import Link from "next/link";
import { CONTACT, FORMS, PRODUCTS, SERVICES, href } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="flogo">
              <Image className="emb" src="/emblem.jpg" alt="" width={40} height={40} />
              <div><b>Fiduciary</b><small>CAPITAL</small></div>
            </div>
            <p>{CONTACT.address}</p>
            <p style={{ marginTop: 10 }}>
              <a href={CONTACT.tel}>{CONTACT.phone}</a>
              <a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>
            </p>
          </div>
          <div>
            <h4>Products</h4>
            {PRODUCTS.map((p) => <Link key={p.slug} href={href(p)}>{p.title}</Link>)}
          </div>
          <div>
            <h4>Services</h4>
            {SERVICES.map((s) => <Link key={s.slug} href={href(s)}>{s.title}</Link>)}
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About us</Link>
            <Link href="/calculators">Calculators</Link>
            <Link href="/contact">Contact</Link>
            <a href={CONTACT.login} target="_blank" rel="noopener">Client login</a>
            <h4 style={{ marginTop: 22 }}>Forms</h4>
            {FORMS.slice(0, 3).map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}
          </div>
        </div>
        <div className="legal">
          <p><b>AMFI Registered Mutual Fund Distributor</b> · SIF Distributor · APMI Registered PMS Distributor<br />ARN-175518 &amp; APRN06572</p>
          <p style={{ marginTop: 12 }}>Disclaimer: Mutual funds and securities investments are subject to market risks. Past performance does not indicate future performance of the schemes of the fund. Please read offer documents carefully before investing.</p>
          <p style={{ marginTop: 12 }}>Press <kbd>?</kbd> for keyboard shortcuts.</p>
        </div>
      </div>
    </footer>
  );
}
