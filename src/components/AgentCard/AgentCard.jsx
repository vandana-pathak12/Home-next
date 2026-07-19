import "./AgentCard.css";

function AgentCard({ image, name, role, bio }) {
  return (
    <div className="agent-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <h4>{role}</h4>

      <p>{bio}</p>
    </div>
  );
}

export default AgentCard;