
import { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQ.css";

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
          "Tripora provides a My Trips section to help you manage saved travel plans in your browser.",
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
          "Yes. Visit the Interactive Map page to explore selected destinations and open their locations in Google Maps.",
      },
      {
        question: "How can I contact Tripora?",
        answer:
          "Visit our Contact page to share your questions, feedback and suggestions.",
      },
      {
        question: "Does Tripora guarantee destination information?",
        answer:
          "Tripora provides travel information for guidance. Please independently verify local conditions, timings, routes and facilities before travelling.",
      },
    ],
  },
];

function FAQ() {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  function toggleQuestion(id: string) {
    setActiveQuestion(activeQuestion === id ? null : id);
  }

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <span className="faq-tag">WE ARE HERE TO HELP</span>
        <h1>Frequently Asked <span>Questions.</span></h1>
        <p>
          Find answers to common questions about discovering destinations
          and planning your journey with Tripora.
        </p>
      </section>

      <section className="faq-content">
        <div className="faq-heading">
          <span className="faq-tag">GOT QUESTIONS?</span>
          <h2>Everything You Need to Know</h2>
          <p>Explore the questions below to find helpful answers.</p>
        </div>

        {faqData.map((section, sectionIndex) => (
          <div className="faq-category" key={section.category}>
            <h3>{section.category}</h3>

            {section.questions.map((item, questionIndex) => {
              const id = `${sectionIndex}-${questionIndex}`;
              const isOpen = activeQuestion === id;

              return (
                <div className={`faq-item ${isOpen ? "active" : ""}`} key={id}>
                  <button
                    className="faq-question"
                    onClick={() => toggleQuestion(id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon">{isOpen ? "−" : "+"}</span>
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
      </section>

      <section className="faq-contact">
        <div>
          <span className="faq-tag">STILL HAVE QUESTIONS?</span>
          <h2>We're Happy to Help.</h2>
          <p>Can't find the answer you're looking for? Get in touch with us.</p>
          <Link to="/contact">Contact Us →</Link>
        </div>
      </section>
    </main>
  );
}

export default FAQ;
