import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { profile } from "../data";
import Reveal from "../components/Reveal";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_CONFIGURED } from "../emailjsConfig";

const STATUS = {
  idle: "idle",
  sending: "sending",
  success: "success",
  error: "error",
};

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(STATUS.idle);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!EMAILJS_CONFIGURED) {
      setStatus(STATUS.error);
      setErrorMsg(
        "EmailJS isn't configured yet — add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to a .env file. See src/emailjsConfig.js for steps."
      );
      return;
    }

    setStatus(STATUS.sending);
    setErrorMsg("");

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      setStatus(STATUS.success);
      formRef.current.reset();
    } catch (err) {
      setStatus(STATUS.error);
      setErrorMsg("Something went wrong sending your message. Please try again, or email me directly.");
    }
  }

  return (
    <section className="contact-page">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">contact</p>
          <h1 className="section-title">Let's talk.</h1>
          <p className="section-sub">
            Tell me a bit about the role or project — I read every message and reply from{" "}
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </p>
        </Reveal>

        <div className="contact-page__grid">
          <Reveal delay={0.1} className="contact-form-wrap">
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="field">
                <label htmlFor="from_name">Name</label>
                <input id="from_name" name="from_name" type="text" required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="from_email">Email</label>
                <input id="from_email" name="from_email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="e.g. Frontend role at..." />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" required placeholder="What are you working on?" />
              </div>

              {/* Sent to simarsinghss19@gmail.com — configured on the EmailJS template, not here. */}
              <input type="hidden" name="to_email" value={profile.email} />

              <motion.button
                type="submit"
                className="btn btn--primary contact-form__submit"
                disabled={status === STATUS.sending}
                whileTap={{ scale: 0.97 }}
              >
                {status === STATUS.sending ? "Sending…" : "Send message"}
              </motion.button>

              {status === STATUS.success && (
                <motion.p
                  className="form-status form-status--success"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thanks — your message is on its way. I'll reply soon.
                </motion.p>
              )}
              {status === STATUS.error && (
                <motion.p
                  className="form-status form-status--error"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {errorMsg}
                </motion.p>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.18} className="contact-direct">
            <div className="contact-direct__card">
              <p className="eyebrow">direct</p>
              <a className="contact-direct__link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="contact-direct__link" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                {profile.phone}
              </a>
              <p className="contact-direct__location">{profile.location}</p>
              <a className="btn btn--outline contact-direct__resume" href="Simar-Bhamra-Resume.pdf" download>
                Download résumé (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
