import "./Benefits.css";
import benefits from "../../data/benefits";
import BenefitCard from "../BenefitCard/BenefitCard";

function Benefits() {
  return (
    <section className="benefits">
      <h2>Why Choose HomeNest?</h2>

      <div className="benefits-container">
        {benefits.map((benefit) => (
          <BenefitCard
            key={benefit.id}
            title={benefit.title}
            description={benefit.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Benefits;