import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PropertyCard from "../components/PropertyCard/PropertyCard";
import properties from "../data/properties";

function Properties() {
  return (
    <>
      <Navbar />

      <section className="properties-page">
        <h1>Explore Our Properties</h1>

        <p>
          Find the perfect property to buy, rent, or lease from our verified listings.
        </p>

        <div className="properties-container">
          {properties.map((property) => (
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

      <Footer />
    </>
  );
}

export default Properties;
