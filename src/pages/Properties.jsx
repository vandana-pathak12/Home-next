import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/PropertyCard/PropertyCard";
import properties from "../data/properties";
import testimonials from "../data/testimonials";
import Testimonial from "../components/Testimonial/Testimonial";
import faq from "../data/faq";
import FAQ from "../components/FAQ/FAQ";

function Properties() {

  const [filter, setFilter] = useState("All");

  const filteredProperties =
    filter === "All"
      ? properties
      : properties.filter((property) => property.type === filter);

  return (
    <>
      <Navbar />

      <section className="properties-page">
        <h1>Explore Our Properties</h1>

        <p>
          Find the perfect property to buy, rent, or lease from our verified listings.
        </p>

        <div className="filter-buttons">
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Buy")}>Buy</button>
          <button onClick={() => setFilter("Rent")}>Rent</button>
          <button onClick={() => setFilter("Lease")}>Lease</button>
        </div>

        <div className="properties-container">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              title={property.title}
              location={property.location}
              size={property.size}
              price={property.price}
            />
          ))}
        </div>
      </section>
      <section className="testimonials">
  <h2>What Our Clients Say</h2>

  <div className="testimonial-container">
    {testimonials.map((item) => (
      <Testimonial
        key={item.id}
        name={item.name}
        review={item.review}
      />
    ))}
  </div>
</section>
<section className="faq-section">
  <h2>Frequently Asked Questions</h2>

  {faq.map((item) => (
    <FAQ
      key={item.id}
      question={item.question}
      answer={item.answer}
    />
  ))}
</section>

      <Footer />
    </>
  );
}

export default Properties;