import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Dream Home Today</h1>
        <p>
          Explore verified properties for buying, renting, and leasing with
          trusted agents and expert guidance.
        </p>

        <Link to="/properties" className="hero-btn">
          Browse Properties
        </Link>
      </div>
    </section>
  );
}


export default Hero;