import QuestionCard from './QuestionCard';

const QuizView = ({
  questions,
  currentQuestion,
  timeLeft,
  score,
  selectedAnswer,
  showAnswer,
  handleAnswerSelect,
  submitAnswer,
  resetQuiz,
}) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4">
    <div className="max-w-3xl mx-auto">
      <QuestionCard
        question={questions[currentQuestion]}
        currentQuestion={currentQuestion}
        questions={questions}
        timeLeft={timeLeft}
        score={score}
        selectedAnswer={selectedAnswer}
        showAnswer={showAnswer}
        handleAnswerSelect={handleAnswerSelect}
        submitAnswer={submitAnswer}
        resetQuiz={resetQuiz}
      />
    </div>
  </div>
);

export default QuizView;