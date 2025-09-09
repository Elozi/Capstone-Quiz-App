import { useQuiz } from './hooks/useQuiz';
import HomeView from './components/HomeView';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import HistoryView from './components/HistoryView';
import './App.css';
import './index.css'

const App = () => {
  const {
    currentView,
    setCurrentView,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    difficulty,
    setDifficulty,
    questionCount,
    setQuestionCount,
    questions,
    currentQuestion,
    timeLeft,
    score,
    selectedAnswer,
    showAnswer,
    answers,
    loading,
    error,
    quizHistory,
    fetchQuestions,
    handleAnswerSelect,
    submitAnswer,
    resetQuiz,
    filteredCategories,
  } = useQuiz();

  return (
    <div className="min-h-screen">
      {currentView === 'home' && (
        <HomeView
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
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
          quizHistory={quizHistory}
          setCurrentView={setCurrentView}
        />
      )}
      {currentView === 'quiz' && (
        <QuizView
          questions={questions}
          currentQuestion={currentQuestion}
          timeLeft={timeLeft}
          score={score}
          selectedAnswer={selectedAnswer}
          showAnswer={showAnswer}
          handleAnswerSelect={handleAnswerSelect}
          submitAnswer={submitAnswer}
          resetQuiz={resetQuiz}
        />
      )}
      {currentView === 'results' && (
        <ResultsView
          score={score}
          questions={questions}
          answers={answers}
          resetQuiz={resetQuiz}
          setCurrentView={setCurrentView}
        />
      )}
      {currentView === 'history' && (
        <HistoryView quizHistory={quizHistory} setCurrentView={setCurrentView} />
      )}
    </div>
  );
};

export default App;