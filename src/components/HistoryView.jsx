import { BarChart3, Home } from 'lucide-react';

const HistoryView = ({ quizHistory, setCurrentView }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
    <div className="max-w-6xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-8 w-8" />
            Quiz History
          </h1>
          <button
            onClick={() => setCurrentView('home')}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-300 flex items-center gap-2"
          >
            <Home className="h-4 w-4" />
            Home
          </button>
        </div>
        {quizHistory.length === 0 ? (
          <div className="text-center text-white">
            <p className="text-xl mb-4">No quiz history yet!</p>
            <p className="text-purple-300">Take your first quiz to see your performance here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {quizHistory.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white/10 rounded-lg p-6 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{quiz.category}</h3>
                  <div className="flex items-center gap-4 text-sm text-purple-200">
                    <span>Date: {quiz.date}</span>
                    <span>Difficulty: {quiz.difficulty}</span>
                    <span>Questions: {quiz.total}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-3xl font-bold mb-1 ${
                      quiz.percentage >= 80 ? 'text-green-400' : quiz.percentage >= 60 ? 'text-yellow-400' : 'text-red-400'
                    }`}
                  >
                    {quiz.percentage}%
                  </div>
                  <div className="text-white text-sm">
                    {quiz.score}/{quiz.total} correct
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

export default HistoryView;