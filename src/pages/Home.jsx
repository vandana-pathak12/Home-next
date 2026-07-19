import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import features from "../data/features";
import FeatureCard from "../components/FeatureCard/FeatureCard";
import Benefits from "../components/Benefits/Benefits";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="features">
        <h2>Why Choose HomeNest?</h2>

        <div className="features-container">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;