
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const faqData = [
  {
    category: "ABOUT TRIPORA",
    questions: [
      {
        question: "What is Tripora?",
        answer:
          "Tripora is a travel planning platform that helps travellers discover destinations, explore places and organize their trips easily.",
      },
      {
        question: "Which destinations does Tripora cover?",
        answer:
          "Tripora currently focuses on Sindhudurg district in Maharashtra, including its beaches, forts, temples, nature spots and beautiful regions.",
      },
      {
        question: "Is Tripora free to use?",
        answer:
          "Yes! Tripora is designed to make travel discovery and trip planning accessible. Some features may evolve as the platform grows.",
      },
    ],
  },
  {
    category: "TRIP PLANNING",
    questions: [
      {
        question: "How can I plan a trip using Tripora?",
        answer:
          "Visit Plan My Trip, enter your travel preferences, budget and duration, explore recommended destinations and create your itinerary.",
      },
      {
        question: "Can I customize my itinerary?",
        answer:
          "Yes. You can use the itinerary as a starting point and organize your travel activities according to your preferences.",
      },
      {
        question: "Can I save my travel plans?",
        answer:
          "Tripora provides a My Travel Space section to help you manage saved travel plans in your browser.",
      },
    ],
  },
  {
    category: "STAYS & BUDGET",
    questions: [
      {
        question: "Can I book hotels through Tripora?",
        answer:
          "No. Tripora does not provide direct hotel booking or payment facilities. It helps you discover stay information and useful external links.",
      },
      {
        question: "Does Tripora provide budget estimates?",
        answer:
          "Yes. You can use the budget calculator to estimate your travel expenses and plan your journey within your budget.",
      },
      {
        question: "Are stay prices guaranteed?",
        answer:
          "No. Prices and availability may change. Always confirm details directly with the property before making travel arrangements.",
      },
    ],
  },
  {
    category: "MAPS & SUPPORT",
    questions: [
      {
        question: "Can I explore destinations on a map?",
        answer:
          "Yes. Explore selected destinations and open their locations in Google Maps.",
      },
      {
        question: "How can I contact Tripora?",
        answer:
          "Use the Contact section on this page to share your questions, feedback and suggestions.",
      },
      {
        question: "Does Tripora guarantee destination information?",
        answer:
          "Tripora provides travel information for guidance. Please independently verify local conditions, timings, routes and facilities before travelling.",
      },
    ],
  },
];

function About() {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  function toggleQuestion(id: string) {
    setActiveQuestion((current) => (current === id ? null : id));
  }

  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero" id="about">
        <div className="about-hero-content">
          <span className="about-tag">DISCOVER THE BEAUTY OF TRAVEL</span>
          <h1>
            Every Journey Begins With a <span>Dream.</span>
          </h1>
          <p>
            Discover beautiful places, plan meaningful journeys and
            explore Sindhudurg with confidence.
          </p>

          <div className="about-hero-actions">
            <Link to="/explore" className="about-btn">
              Explore Destinations →
            </Link>
            <a href="#contact" className="about-outline-btn">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* SECTION NAVIGATION */}
      <nav className="about-section-nav">
        <a href="#about">About Us</a>
        <a href="#mission">Our Mission</a>
        <a href="#contact">Contact</a>
        <a href="#faqs">FAQs</a>
      </nav>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000"
            alt="Beautiful travel destination"
          />
        </div>

        <div className="about-text">
          <span className="about-tag">WHO WE ARE</span>
          <h2>
            Welcome to <span>Tripora</span>
          </h2>
          <p>
            Tripora is a travel planning platform designed to help
            travellers discover beautiful destinations, explore local
            experiences and organize their trips with confidence.
          </p>
          <p>
            Our journey begins in Sindhudurg, Maharashtra — a beautiful
            destination filled with beaches, forts, temples and nature.
          </p>
          <Link to="/explore" className="about-text-link">
            Discover Our Destinations →
          </Link>
        </div>
      </section>

      {/* MISSION / VISION / PROMISE */}
      <section className="about-mission" id="mission">
        <div className="mission-card">
          <span>🎯</span>
          <h3>Our Mission</h3>
          <p>
            To make travel discovery and trip planning simple and enjoyable.
          </p>
        </div>

        <div className="mission-card">
          <span>🌍</span>
          <h3>Our Vision</h3>
          <p>
            To inspire people to discover new places and experiences.
          </p>
        </div>

        <div className="mission-card">
          <span>💚</span>
          <h3>Our Promise</h3>
          <p>
            To provide helpful travel information and organized itineraries.
          </p>
        </div>
      </section>

      {/* WHY TRIPORA */}
      <section className="about-why">
        <div>
          <span className="about-tag">WHY TRIPORA?</span>
          <h2>
            Your Travel Planning, <span>Made Easier.</span>
          </h2>
          <p>
            Everything you need to organize your next journey in one place.
          </p>
        </div>

        <div className="about-features">
          <p>✓ Discover beautiful destinations</p>
          <p>✓ Explore places through interactive maps</p>
          <p>✓ Find useful stay information</p>
          <p>✓ Create personalized itineraries</p>
          <p>✓ Estimate your travel budget</p>
          <p>✓ Save and manage your trips</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact" id="contact">
        <div className="about-contact-heading">
          <span className="about-tag">WE WOULD LOVE TO HEAR FROM YOU</span>
          <h2>
            Let's Start a <span>Conversation.</span>
          </h2>
          <p>
            Have a question, suggestion or feedback? We are always happy
            to hear from curious travellers.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <span className="about-tag">GET IN TOUCH</span>
            <h3>Let's Connect!</h3>
            <p>
              Whether you need help planning your journey or want to share
              an idea, feel free to reach out.
            </p>

            <div className="contact-detail">
              <span>📍</span>
              <div>
                <h4>Our Beginning</h4>
                <p>Sindhudurg, Maharashtra, India</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>🌴</span>
              <div>
                <h4>Explore With Us</h4>
                <p>Discover the beauty of Konkan with Tripora.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>💬</span>
              <div>
                <h4>Feedback & Suggestions</h4>
                <p>Your ideas help us improve the Tripora experience.</p>
              </div>
            </div>

            <div className="contact-social">
              <p>Discover. Plan. Explore.</p>
              <Link to="/explore">Explore Destinations →</Link>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3>Send Us a Message</h3>
            <p>Fill in the details below.</p>

            {submitted && (
              <div className="contact-success" role="status">
                Thank you! Your message has been received in this demo.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />

              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="What is this about?"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                required
              />

              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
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
        </div>
      </section>

      {/* FAQ */}
      <section className="about-faq" id="faqs">
        <div className="faq-heading">
          <span className="about-tag">GOT QUESTIONS?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find helpful answers about discovering destinations and
            planning your journey with Tripora.
          </p>
        </div>

        <div className="faq-content">
          {faqData.map((section, sectionIndex) => (
            <div className="faq-category" key={section.category}>
              <h3>{section.category}</h3>

              {section.questions.map((item, questionIndex) => {
                const id = `${sectionIndex}-${questionIndex}`;
                const isOpen = activeQuestion === id;

                return (
                  <div
                    className={`faq-item ${isOpen ? "active" : ""}`}
                    key={id}
                  >
                    <button
                      className="faq-question"
                      type="button"
                      onClick={() => toggleQuestion(id)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <span className="about-tag">YOUR NEXT ADVENTURE STARTS HERE</span>
        <h2>Let's Make Your Next Journey Memorable.</h2>
        <p>Discover. Plan. Explore.</p>
        <Link to="/plan" className="about-btn">
          Start Planning →
        </Link>
      </section>
    </main>
  );
}

export default About;
