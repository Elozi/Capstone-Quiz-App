import { Clock, CheckCircle, XCircle } from 'lucide-react';

const QuestionCard = ({
  question,
  currentQuestion,
  questions,
  timeLeft,
  score,
  selectedAnswer,
  showAnswer,
  handleAnswerSelect,
  submitAnswer,
  resetQuiz,
}) => (
  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
    <div className="flex justify-between items-center mb-6">
      <div className="text-white">
        <span className="text-lg font-semibold">
          Question {currentQuestion + 1} of {questions.length}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-white">
          <Clock className="h-5 w-5" />
          <span className={`font-bold ${timeLeft <= 10 ? 'text-red-400' : ''}`}>
            {timeLeft}s
          </span>
        </div>
        <div className="text-white font-semibold">
          Score: {score}/{questions.length}
        </div>
      </div>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
      <div
        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
      />
    </div>
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">{question?.question}</h2>
      <div className="space-y-4">
        {question?.options.map((option, index) => {
          let buttonClass =
            'w-full p-4 text-left rounded-lg transition duration-300 ';
          if (showAnswer) {
            if (option === question.correct) {
              buttonClass += 'bg-green-500 text-white';
            } else if (option === selectedAnswer && option !== question.correct) {
              buttonClass += 'bg-red-500 text-white';
            } else {
              buttonClass += 'bg-gray-600 text-gray-300';
            }
          } else {
            if (selectedAnswer === option) {
              buttonClass += 'bg-purple-600 text-black';
            } else {
              buttonClass += 'bg-white/10 text-black hover:bg-white/20';
            }
          }
          return (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              className={buttonClass}
              disabled={showAnswer}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showAnswer && option === question.correct && (
                  <CheckCircle className="h-5 w-5" />
                )}
                {showAnswer && option === selectedAnswer && option !== question.correct && (
                  <XCircle className="h-5 w-5" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
    <div className="flex justify-between">
      <button
        onClick={resetQuiz}
        className="px-6 py-3 bg-gray-600 text-black rounded-lg hover:bg-gray-700 transition duration-300"
      >
        Quit Quiz
      </button>
      {!showAnswer && (
        <button
          onClick={submitAnswer}
          disabled={!selectedAnswer}
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}
    </div>
  </div>
);

export default QuestionCard;