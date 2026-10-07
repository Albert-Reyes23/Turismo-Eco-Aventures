import { useId, useState } from "react";
import Icon from "../ui/Icon";
export default function FAQItem({ number, question, answer }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
      >
        <span>{number}</span>
        <strong>{question}</strong>
        <span className="faq-toggle-icon">
          <Icon name="plus" size={18} />
        </span>
      </button>
      <div id={id} className="faq-answer">
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
