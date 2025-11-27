export default function QuestionCard({ q, index, selected, onSelect }) {
  return (
    <div className="question-card">
      <h3>{index + 1}. {q.question}</h3>

      {q.options.map((opt, i) => (
        <label key={i} className="option">
          <input
            type="radio"
            name={`q-${index}`}
            checked={selected === i}
            onChange={() => onSelect(index, i)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}
