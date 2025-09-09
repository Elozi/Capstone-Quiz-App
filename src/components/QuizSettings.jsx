import { Play, RefreshCw } from 'lucide-react';

const QuizSettings = ({
  selectedCategory,
  setSelectedCategory,
  difficulty,
  setDifficulty,
  questionCount,
  setQuestionCount,
  filteredCategories,
  fetchQuestions,
  loading,
  error,
}) => (
  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8">
    <div className="grid md:grid-cols-2 gap-6 mb-6">
      <div>
        <label className="block text-white font-medium mb-3">Select Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500"
        >
          <option value="">Choose a category</option>
          {filteredCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-white font-medium mb-3">Difficulty Level</label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
    </div>
    <div className="mb-6">
      <label className="block text-white font-medium mb-3">
        Number of Questions: {questionCount}
      </label>
      <input
        type="range"
        min="5"
        max="20"
        value={questionCount}
        onChange={(e) => setQuestionCount(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
      />
      <div className="flex justify-between text-sm text-purple-200 mt-1">
        <span>5</span>
        <span>20</span>
      </div>
    </div>
    <button
      onClick={fetchQuestions}
      disabled={!selectedCategory || loading}
      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <RefreshCw className="animate-spin h-5 w-5" />
          Loading Questions...
        </>
      ) : (
        <>
          <Play className="h-5 w-5" />
          Start Quiz
        </>
      )}
    </button>
    {error && (
      <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
        {error}
      </div>
    )}
  </div>
);

export default QuizSettings;