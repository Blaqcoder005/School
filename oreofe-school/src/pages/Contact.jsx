import React, { useState } from "react";
import "../styles/global.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message has been received.`);
    setName("");
    setEmail("");
    setMessage("");
    // Later: connect to backend API
  };

  return (
    <main className="contact-page">
      <section className="contact-header">
        <h2>Contact Us</h2>
        <p>Reach out for inquiries, admissions, or general information.</p>
      </section>

      {/* Contact Info */}
      <section className="contact-info">
        <div className="info-card">
          <h3>Address</h3>
          <p>Ore‑ofe Oluwa Schools, Ibadan, Oyo State, Nigeria</p>
        </div>
        <div className="info-card">
          <h3>Phone</h3>
          <p>+234 802 345 6789</p>
        </div>
        <div className="info-card">
          <h3>Email</h3>
          <p>info@oreofeoluwaschools.com</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            required
          />
          <button type="submit" className="cta-btn">Send Message</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
