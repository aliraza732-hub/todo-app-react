import { useQuizStore } from "../store/useQuizStore";
import Timer from "./Timer";

function QuizScreen() {
  const questions = useQuizStore((state) => state.questions);
  const currentQuestionIndex = useQuizStore(
    (state) => state.currentQuestionIndex,
  );
  const selectedOption = useQuizStore((state) => state.selectedOption);
  const selectOption = useQuizStore((state) => state.selectOption);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const userAnswers = useQuizStore((state) => state.userAnswers);

  const submitAnswer = useQuizStore((state) => state.submitAnswer);
  const nextQuestion = useQuizStore((state) => state.nextQuestion);
  const finishQuiz = useQuizStore((state) => state.finishQuiz);

  const hasAnswered = userAnswers.length > currentQuestionIndex;
  const currentAnswer = hasAnswered ? userAnswers[currentQuestionIndex] : null;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ margin: 0, color: "#667eea", fontSize: "24px" }}>
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </h2>
        <Timer /> {/* Add timer here! */}
      </div>

      <h3>{currentQuestion.question}</h3>

      {/* This is where the magic happens! */}
      {currentQuestion.options.map((option, index) => {
        const isSelected = selectedOption === index;
        // console.log('isSelectecd', isSelected)

        return (
          <div
            key={index}
            onClick={() => {
              selectOption(index); // ← This passes 0, 1, 2, or 3
            }}
            style={{
              padding: "20px",
              border: isSelected ? "3px solid blue" : "2px solid gray",
              marginBottom: "10px",
              cursor: "pointer",
            }}
          >
            {String.fromCharCode(65 + index)}. {option}
          </div>
        );
      })}
      {/* Submit Button or Feedback */}
      {!hasAnswered && (
        <button
          onClick={submitAnswer}
          disabled={selectedOption === null}
          style={{
            width: "100%",
            padding: "15px",
            background: selectedOption === null ? "#ccc" : "#667eea",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: selectedOption === null ? "not-allowed" : "pointer",
            opacity: selectedOption === null ? 0.5 : 1,
          }}
        >
          Submit Answer
        </button>
      )}
      {hasAnswered && currentAnswer && (
        <div
          style={{
            padding: "20px",
            borderRadius: "10px",
            background: currentAnswer.isCorrect ? "#e8f5e9" : "#ffebee",
            border: `2px solid ${currentAnswer.isCorrect ? "#4caf50" : "#f44336"}`,
          }}
        >
          <h3
            style={{
              margin: "0 0 10px 0",
              color: currentAnswer.isCorrect ? "#2e7d32" : "#c62828",
            }}
          >
            {currentAnswer.isCorrect ? "✅ Correct!" : "❌ Wrong!"}
          </h3>
          <p style={{ margin: 0, color: "#666" }}>
            {currentAnswer.isCorrect
              ? "Great job! You got it right!"
              : `The correct answer was: ${String.fromCharCode(65 + currentQuestion.correctAnswer)}`}
          </p>
          <button
            style={{
              width: "100%",
              padding: "15px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
            onClick={isLastQuestion ? finishQuiz : nextQuestion}
          >
            {isLastQuestion ? "Finish Quiz 🎉" : "Next Question →"}
          </button>
        </div>
      )}
    </div>
  );
}

export default QuizScreen;
