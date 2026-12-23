import { useState } from "react";
import Social from "./Social";
import { BACKEND, EMAIL } from "./data";
export default function Contact() {
  const [status, setStatus] = useState("");
  const send = async e => {
    e.preventDefault();
    const form = e.target, d = Object.fromEntries(new FormData(form));
    if (!BACKEND) {
      location.href = `mailto:${EMAIL}?subject=Portfolio enquiry&body=${encodeURIComponent(d.message + "\n\n" + d.name + " " + d.email)}`;
      return setStatus("Opening your email app. Press send there to deliver the message.");
    }
    setStatus("Sending...");
    try {
      const r = await fetch(BACKEND + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      form.reset(); setStatus("Message sent. Thank you!");
    } catch { setStatus(`Message not sent. Please email ${EMAIL}.`); }
  };
  return (
    <section id="contact" className="rv">
      <h2>Send me an enquiry</h2>
      <p>Reach me directly:</p><Social />
      <form onSubmit={send}>
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
        <textarea name="message" rows="5" placeholder="Your message" required />
        <button className="btn solid">Send message</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
