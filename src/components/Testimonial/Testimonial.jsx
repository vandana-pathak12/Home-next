import "./Testimonial.css";

function Testimonial({ name, review }) {
  return (
    <div className="testimonial-card">
      <p>"{review}"</p>
      <h4>- {name}</h4>
    </div>
  );
}

export default Testimonial;