import React, { useRef, useState } from "react";
import { HiOutlineMail } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import emailjs from "emailjs-com";
import { tilt } from "../../tilt";

const Contact = ({ profile }) => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending…");
    emailjs
      .sendForm("service_toecz9w", "template_oxr8189", form.current, "-IovJlq6uwUXt1uT7")
      .then(() => {
        setStatus("Message sent. Thanks!");
        form.current.reset();
      })
      .catch(() => setStatus("Could not send. Please email me directly."));
  };

  return (
    <section id="contact" className="container">
      <span className="eyebrow">Get in touch</span>
      <h2 className="title">Let's build something <span className="gradient">great</span></h2>
      <p className="lead">Hiring for a React.js / Next.js role or have a project in mind? My inbox is open.</p>
      <div className="contactGrid">
        <div className="contactOptions">
          <a className="card contactOption" href={`mailto:${profile.email}`} {...tilt()}>
            <HiOutlineMail className="statIcon" />
            <h4>Email</h4>
            <small>{profile.email}</small>
          </a>
          <a className="card contactOption" href={`https://api.whatsapp.com/send?phone=${profile.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" {...tilt()}>
            <BsWhatsapp className="statIcon" />
            <h4>WhatsApp</h4>
            <small>{profile.phone}</small>
          </a>
        </div>
        <form ref={form} onSubmit={sendEmail} className="card contactForm">
          <input type="text" name="name" placeholder="Your full name" aria-label="Your full name" required />
          <input type="email" name="email" placeholder="Your email" aria-label="Your email" required />
          <textarea name="message" rows={7} placeholder="Your message" aria-label="Your message" required />
          <button type="submit" className="btn btn-primary">Send message</button>
          {status && <small role="status">{status}</small>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
