import "./PropertyCard.css";

function PropertyCard({ title, location, size, price }) {
  return (
    <div className="property-card">
      <h3>{title}</h3>

      <p>
        <strong>Location:</strong> {location}
      </p>

      <p>
        <strong>Size:</strong> {size}
      </p>

      <p>
        <strong>Price:</strong> {price}
      </p>

      <button>View Details</button>
    </div>
  );
}

export default PropertyCard;