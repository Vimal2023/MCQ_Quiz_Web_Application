import { useLocation, useNavigate } from "react-router-dom";
import { calculateScore } from "../utils/calculateScore";
import ResultItem from "../components/ResultItem";

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/");
    return null; // stop rendering if no state
  }

  const { questions, answers } = state;
  const score = calculateScore(questions, answers);

  const handleRestart = () => {
    // Navigate back to quiz page
    navigate("/", { replace: true }); // replace:true avoids history stacking
  };

  return (
    <div className="container">
      <h1>Your Score: {score} / {questions.length}</h1>

      {questions.map((q, i) => (
        <ResultItem
          key={i}
          q={q}
          userAnswer={answers[i]}
        />
      ))}

      <button
        onClick={handleRestart}
        className="restart-btn"
      >
        Restart Quiz
      </button>
    </div>
  );
}
