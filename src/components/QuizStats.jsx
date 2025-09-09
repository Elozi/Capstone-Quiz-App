import { BarChart3 } from 'lucide-react';

const QuizStats = ({ quizHistory, setCurrentView }) => (
  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-2xl font-bold text-white flex items-center gap-2">
        <BarChart3 className="h-6 w-6" />
        Quick Stats
      </h3>
      <button
        onClick={() => setCurrentView('history')}
        className="text-purple-300 hover:text-white transition duration-300"
      >
        View All →
      </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white/10 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-green-400">{quizHistory.length}</div>
        <div className="text-purple-200">Quizzes Taken</div>
      </div>
      <div className="bg-white/10 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-blue-400">
          {Math.round(quizHistory.reduce((acc, quiz) => acc + quiz.percentage, 0) / quizHistory.length)}%
        </div>
        <div className="text-purple-200">Average Score</div>
      </div>
      <div className="bg-white/10 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-purple-400">
          {Math.max(...quizHistory.map((quiz) => quiz.percentage))}%
        </div>
        <div className="text-purple-200">Best Score</div>
      </div>
    </div>
  </div>
);

export default QuizStats;