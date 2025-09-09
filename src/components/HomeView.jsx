import SearchBar from './SearchBar';
import QuizSettings from './QuizSettings';
import QuizStats from './QuizStats';

const HomeView = ({
  searchTerm,
  setSearchTerm,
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
  quizHistory,
  setCurrentView,
}) => (
  <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-4">🧠 Quiz Master</h1>
        <p className="text-xl text-purple-200">
          Challenge yourself with quizzes on various topics!
        </p>
      </div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <QuizSettings
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        questionCount={questionCount}
        setQuestionCount={setQuestionCount}
        filteredCategories={filteredCategories}
        fetchQuestions={fetchQuestions}
        loading={loading}
        error={error}
      />
      {quizHistory.length > 0 && (
        <QuizStats quizHistory={quizHistory} setCurrentView={setCurrentView} />
      )}
    </div>
  </div>
);

export default HomeView;