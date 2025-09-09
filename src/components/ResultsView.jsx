import { Trophy } from 'lucide-react';

const ResultsView = ({ score, questions, answers, resetQuiz, setCurrentView }) => (
  <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900 p-4">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
        <div className="mb-8">
          <Trophy className="h-24 w-24 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h1>
          <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400 mb-2">
            {Math.round((score / questions.length) * 100)}%
          </div>
          <p className="text-xl text-white">
            You scored {score} out of {questions.length} questions correctly!
          </p>
        </div>
        <div className="bg-white/10 rounded-xl p-6 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Answer Review</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {answers.map((answer, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${
                  answer.isCorrect ? 'bg-green-500/20 border border-green-500' : 'bg-red-500/20 border border-red-500'
                }`}
              >
                <div className="text-white font-medium mb-2">
                  Q{index + 1}: {answer.question}
                </div>
                <div className="text-sm">
                  <div className={`${answer.isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                    Your answer: {answer.selected}
                  </div>
                  {!answer.isCorrect && (
                    <div className="text-green-300">Correct answer: {answer.correct}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-4 justify-center">
          <button
            onClick={resetQuiz}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition duration-300"
          >
            Take Another Quiz
          </button>
          <button
            onClick={() => setCurrentView('history')}
            className="px-8 py-3 bg-gray-600 !text-black font-bold rounded-lg hover:bg-gray-700 transition duration-300"
          >
            View History
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default ResultsView;