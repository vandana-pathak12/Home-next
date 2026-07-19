import { useState } from "react";
import "./FAQ.css";

function FAQ({ question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="faq-item">
      <div
        className="faq-question"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        <h3>{question}</h3>
        <span>{showAnswer ? "-" : "+"}</span>
      </div>

      {showAnswer && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQ;