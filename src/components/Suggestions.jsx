// Each chip shows a short label and fills the search box with the full question.
const SUGGESTIONS = [
  { label: 'Her major works', question: 'What are the major works of Anna Julia Cooper?' },
  { label: 'Views on education', question: 'What were Anna Julia Cooper’s views on education?' },
  {
    label: 'Role in the women’s movement',
    question: 'What role did Anna Julia Cooper play in the women’s movement?',
  },
  { label: 'Her legacy', question: 'What is the legacy of Anna Julia Cooper?' },
];

export default function Suggestions({ onPick }) {
  return (
    <div className="suggestions">
      <span className="suggestions-label">Try a question:</span>
      {SUGGESTIONS.map((s) => (
        <button key={s.label} type="button" className="chip" onClick={() => onPick(s.question)}>
          {s.label}
        </button>
      ))}
    </div>
  );
}
