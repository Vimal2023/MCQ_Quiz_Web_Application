export default function ResultItem({ q, userAnswer }) {
  const isCorrect = userAnswer === q.correctAnswer;

  return (
    <div className="result-card">
      <h3>{q.question}</h3>

      <p><b>Your Answer:</b> {q.options[userAnswer] || "Not Attempted"}</p>
      <p><b>Correct Answer:</b> {q.options[q.correctAnswer]}</p>

      <p className={isCorrect ? "correct" : "wrong"}>
        {isCorrect ? "Correct ✔" : "Wrong ✘"}
      </p>

      {!isCorrect && (
        <p><b>Explanation:</b> {q.explanation}</p>
      )}
    </div>
  );
}
