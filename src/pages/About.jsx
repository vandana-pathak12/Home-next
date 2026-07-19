import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AgentCard from "../components/AgentCard/AgentCard";
import agents from "../data/agents";
import timeline from "../data/timeline";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-page">
        <h1>About HomeNest</h1>
        <p>
          HomeNest is a trusted real estate platform helping people find
          their dream homes with verified listings and expert guidance.
        </p>
      </section>

      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to make buying, renting, and leasing properties
          simple, transparent, and stress-free for everyone.
        </p>

        <h2>Our Vision</h2>
        <p>
          To become the most trusted real estate platform by connecting
          buyers, renters, and property owners through technology and
          excellent customer service.
        </p>
      </section>
      <section className="agents-section">
  <h2>Meet Our Team</h2>

  <div className="agents-container">
    {agents.map((agent) => (
      <AgentCard
        key={agent.id}
        image={agent.image}
        name={agent.name}
        role={agent.role}
        bio={agent.bio}
      />
    ))}
  </div>
</section>

<section className="timeline-section">
  <h2>Our Journey</h2>

  <div className="timeline">
    {timeline.map((item) => (
      <div key={item.id} className="timeline-item">
        <h3>{item.year}</h3>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
    ))}
  </div>
</section>

      <Footer />
    </>
  );
}

export default About;