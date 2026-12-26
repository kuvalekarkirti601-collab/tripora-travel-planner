
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="tripora-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>tripora<span>.</span></h2>
          <p>
            Discover beautiful places, plan meaningful journeys
            and explore Sindhudurg with confidence.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/explore">Destinations</Link>
          <Link to="/plan">Plan My Trip</Link>
          <Link to="/my-trips">My Trips</Link>
        </div>

        <div className="footer-about">
          <h3>Our Journey</h3>
          <p>Starting with the beautiful Sindhudurg.</p>
          <p>Discover. Plan. Explore.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Tripora. All rights reserved.</p>
        <p>Made with care for curious travellers.</p>
      </div>
    </footer>
  );
}

export default Footer;
