import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import useTimer from "../hooks/useTimer";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const time = useTimer(600); // 10 minutes

  // Fetch questions once
  useEffect(() => {
    axios.get("http://localhost:5000/api/questions").then((res) => {
      setQuestions(res.data);
    });
  }, []);

  const handleSelect = (qIndex, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  // Memoize handleSubmit so it doesn't re-create on every render
  const handleSubmit = useCallback(() => {
    navigate("/result", { state: { questions, answers } });
  }, [navigate, questions, answers]);

  // Auto-submit on time end
  useEffect(() => {
    if (time === 0) {
      handleSubmit();
    }
  }, [time, handleSubmit]);

  return (
    <div className="container">
      <h1>MCQ Quiz</h1>

      <Timer time={time} />

      {questions.map((q, i) => (
        <QuestionCard
          key={i}
          q={q}
          index={i}
          selected={answers[i]}
          onSelect={handleSelect}
        />
      ))}

      <button onClick={handleSubmit} className="submit-btn">
        Submit Quiz
      </button>
    </div>
  );
}
