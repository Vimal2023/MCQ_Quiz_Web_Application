export const calculateScore = (questions, answers) => {
  let score = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) score++;
  });

  return score;
};
