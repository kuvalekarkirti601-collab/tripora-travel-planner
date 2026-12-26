
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      return;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div>
          <span className="contact-tag">WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>Let's Start a <span>Conversation.</span></h1>
          <p>
            Have a question, suggestion or feedback? We are always happy
            to hear from curious travellers.
          </p>
        </div>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <span className="contact-tag">GET IN TOUCH</span>
          <h2>Let's Connect!</h2>
          <p>
            Whether you need help planning your journey or want to share
            an idea, feel free to reach out.
          </p>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h3>Our Beginning</h3>
              <p>Sindhudurg, Maharashtra, India</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>🌴</span>
            <div>
              <h3>Explore With Us</h3>
              <p>Discover the beauty of Konkan with Tripora.</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>💬</span>
            <div>
              <h3>Feedback & Suggestions</h3>
              <p>Your ideas help us improve the Tripora experience.</p>
            </div>
          </div>

          <div className="contact-social">
            <p>Discover. Plan. Explore.</p>
            <Link to="/explore">Explore Destinations →</Link>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h2>Send Us a Message</h2>
          <p>Fill in the details below.</p>

          {submitted && (
            <div className="contact-success">
              Thank you! Your message has been received in this demo.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="What is this about?"
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: e.target.value })
              }
              required
            />

            <label>Your Message</label>
            <textarea
              rows={5}
              placeholder="Write your message here..."
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              required
            />

            <button type="submit">Send Message →</button>
          </form>

          <p className="contact-note">
            Note: This is currently a demo form. Messages are not sent
            to an email or stored in a database yet.
          </p>
        </div>
      </section>

      <section className="contact-bottom">
        <h2>Ready for Your Next Adventure?</h2>
        <p>Let Tripora help you discover something beautiful.</p>
        <Link to="/plan">Start Planning →</Link>
      </section>
    </main>
  );
}

export default Contact;
