
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  {
    number: "01",
    title: "Discover Places",
    description:
      "Explore beautiful destinations and find places that match your interests.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Smart Trip Planning",
    description:
      "Get personalized destination suggestions and a day-wise travel itinerary.",
    icon: "✧",
  },
  {
    number: "03",
    title: "Plan Your Budget",
    description:
      "Estimate your accommodation, food, transport and activity expenses.",
    icon: "◈",
  },
];

const destinations = [
  {
    name: "Malvan",
    subtitle: "Beaches & Coastal Beauty",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Devgad",
    subtitle: "Lighthouse & Sea Views",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Sawantwadi",
    subtitle: "Culture & Heritage",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Vengurla",
    subtitle: "Nature & Peace",
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85",
  },
];

const adventures = [
  {
    number: "01",
    name: "Scuba Diving",
    category: "UNDERWATER ADVENTURE",
    description: "Discover the fascinating world beneath the waves.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    name: "Parasailing",
    category: "WATER SPORTS",
    description: "Experience breathtaking views from above the sea.",
    image:
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    name: "Jet Ski",
    category: "WATER SPORTS",
    description: "Add speed and excitement to your coastal escape.",
    image:
      "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    name: "Kayaking",
    category: "WATER EXPLORATION",
    description: "Explore peaceful waters and beautiful surroundings.",
    image:
      "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "05",
    name: "Banana Boat Ride",
    category: "GROUP ADVENTURE",
    description: "Share an exciting water adventure with your friends.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "06",
    name: "Trekking",
    category: "LAND ADVENTURE",
    description: "Discover scenic trails and beautiful green landscapes.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85",
  },
];

const steps = [
  {
    number: "01",
    icon: "⌖",
    title: "Tell us your interests",
    description:
      "Share your travel preferences, budget and trip duration.",
  },
  {
    number: "02",
    icon: "✧",
    title: "Get your trip plan",
    description:
      "Discover suitable places, stays and a suggested itinerary.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Explore with confidence",
    description:
      "Review your plan, save your trip and get ready to explore.",
  },
];

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="hero-section">

        {/* CINEMATIC BACKGROUND SCENES */}
        <div className="hero-scene scene-ocean"></div>
        <div className="hero-scene scene-mountains"></div>
        <div className="hero-scene scene-forest"></div>
        <div className="hero-scene scene-sunset"></div>

        <div className="hero-overlay-glow"></div>

        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-label hero-enter hero-delay-1">
              DISCOVER YOUR NEXT JOURNEY
            </p>

            <h1 className="hero-enter hero-delay-2">
              Don't know
              <br />
              where to go?
              <br />
              <span>Let's discover.</span>
            </h1>

            <p className="hero-description hero-enter hero-delay-3">
              Your journey starts with an idea. Let Tripora help you
              discover beautiful places, create your perfect itinerary
              and plan unforgettable experiences.
            </p>

            <div className="hero-actions hero-enter hero-delay-4">
              <Link to="/plan" className="primary-button">
                Plan My Trip <span>↗</span>
              </Link>

              <Link to="/explore" className="secondary-button">
                Explore Destinations
              </Link>
            </div>

            <div className="hero-location hero-enter hero-delay-5">
              <span>✦</span>
              Starting with the beautiful Sindhudurg
            </div>
          </div>

          <div className="hero-side-note hero-enter hero-delay-4">
            <span className="note-icon">✦</span>
            <div>
              <p>YOUR JOURNEY BEGINS HERE</p>
              <h3>Find your own little paradise.</h3>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 — DISCOVER</span>
          <span className="scroll-indicator">
            SCROLL TO EXPLORE <span>↓</span>
          </span>
        </div>

        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <p>
          A NEW WAY TO <span>EXPERIENCE KONKAN.</span>
        </p>
        <div className="intro-line"></div>
        <p>DISCOVER · PLAN · EXPERIENCE</p>
      </section>

      {/* WHY TRIPORA */}
      <section className="why-section">
        <div className="section-heading reveal">
          <p className="section-label">WHY CHOOSE TRIPORA</p>

          <h2>
            Your journey,
            <br />
            <span>made simpler.</span>
          </h2>

          <p>
            Planning a trip should be exciting, not confusing.
            We bring everything together to make your journey easier.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <article
              className="feature-card reveal"
              style={{ "--delay": `${index * 130}ms` } as React.CSSProperties}
              key={feature.number}
            >
              <div className="feature-top">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-number">{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <span className="feature-decoration">✳</span>
            </article>
          ))}
        </div>
      </section>

      {/* EXPLORE DESTINATIONS */}
      <section className="explore-section">
        <div className="explore-heading reveal">
          <div>
            <p className="section-label">EXPLORE THE BEAUTY</p>

            <h2>
              Places worth
              <br />
              <span>discovering.</span>
            </h2>

            <p>
              From peaceful beaches to beautiful landscapes,
              discover the hidden beauty of Sindhudurg.
            </p>
          </div>

          <Link to="/explore" className="view-all-link">
            Explore all places <span>↗</span>
          </Link>
        </div>

<div className="destination-slider">
  <div className="destination-track">
    {[...destinations, ...destinations].map((destination, index) => (
      <Link
        to={`/explore/${destination.name.toLowerCase()}`}
        className={`destination-card destination-card-${(index % destinations.length) + 1}`}
        key={`${destination.name}-${index}`}
        aria-hidden={index >= destinations.length}
        tabIndex={index >= destinations.length ? -1 : 0}
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
        />

        <div className="destination-number">
          0{(index % destinations.length) + 1}
        </div>

        <div className="destination-overlay">
          <p>{destination.subtitle}</p>
          <h3>{destination.name}</h3>
          <span className="destination-arrow">↗</span>
        </div>
      </Link>
    ))}
  </div>
</div>

              
      </section>

      {/* ADVENTURE EXPERIENCES */}
      <section className="adventure-section">
        <div className="adventure-heading reveal">
          <div>
            <p className="section-label">ADD A LITTLE THRILL</p>

            <h2>
              Adventure
              <br />
              <span>is calling.</span>
            </h2>

            <p>
              From exciting water sports to outdoor adventures,
              discover new experiences and make your journey memorable.
            </p>
          </div>

          <Link to="/explore" className="view-all-link adventure-view-link">
            Explore activities <span>↗</span>
          </Link>
        </div>

<div className="adventure-slider">
  <div className="adventure-track">
    {[...adventures, ...adventures].map((activity, index) => (
      <Link
        to="/explore"
        className="adventure-card"
        key={`${activity.number}-${index}`}
        aria-hidden={index >= adventures.length}
        tabIndex={index >= adventures.length ? -1 : 0}
      >
        <img
          src={activity.image}
          alt={activity.name}
          loading="lazy"
        />

        <span className="adventure-number">
          {activity.number}
        </span>

        <div className="adventure-overlay">
          <p>{activity.category}</p>
          <h3>{activity.name}</h3>
          <span className="adventure-description">
            {activity.description}
          </span>
          <span className="adventure-arrow">↗</span>
        </div>
      </Link>
    ))}
  </div>
</div>


        <div className="adventure-bottom-note reveal">
          <span>✦</span>
          <p>DISCOVER MORE. EXPERIENCE MORE. MAKE MEMORIES.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      
<section className="how-section">
  <div className="section-heading">
    <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
    <h2>Three Steps. One Beautiful Journey.</h2>
    <p>From your first idea to your next unforgettable adventure.</p>
  </div>

  <div className="steps-slider">
    <div className="steps-track">
      {[...steps, ...steps].map((step, index) => (
        <article
          className="step-card"
          key={`${step.number}-${index}`}
          aria-hidden={index >= steps.length}
        >
          <span className="step-number">{step.number}</span>
          <div className="step-icon">{step.icon}</div>
          <div className="step-content">
            <span className="step-label">
              {index % 3 === 0
                ? "DISCOVER"
                : index % 3 === 1
                ? "PLAN"
                : "EXPERIENCE"}
            </span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
          <span className="step-arrow">↗</span>
        </article>
      ))}
    </div>
  </div>
</section>


      {/* CTA */}
      <section className="cta-section">
        <div className="cta-glow"></div>

        <div className="cta-content reveal">
          <p>YOUR NEXT ADVENTURE IS CLOSER THAN YOU THINK</p>

          <h2>
            The world is waiting.
            <br />
            <span>Where will you go?</span>
          </h2>

          <Link to="/plan" className="cta-button">
            Start Planning <span>↗</span>
          </Link>
        </div>

        <div className="cta-decoration">TRIPORA</div>
      </section>

    </main>
  );
}

export default Home;
