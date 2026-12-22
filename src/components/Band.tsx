import ContactForm from "./ContactForm";

export default function Band() {
  return (
    <section style={{ paddingTop: 0 }} id="contact">
      <div className="wrap">
        <div className="band rv">
          <div>
            <h2 className="t">Tell us what you are saving for.</h2>
            <p>Leave your number and a goal. Submitting opens WhatsApp with your message ready to send to our team.</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
