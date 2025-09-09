import { useState, useEffect } from 'react';
import { decodeHtml } from '../utils/decodeHtml';

const defaultCategories = [
  { id: 9, name: 'General Knowledge' },
  { id: 17, name: 'Science & Nature' },
  { id: 23, name: 'History' },
  { id: 11, name: 'Entertainment: Film' },
  { id: 12, name: 'Entertainment: Music' },
  { id: 21, name: 'Sports' },
  { id: 22, name: 'Geography' },
  { id: 18, name: 'Science: Computers' },
  { id: 19, name: 'Science: Mathematics' },
  { id: 20, name: 'Mythology' },
];

export const useQuiz = () => {
  const [currentView, setCurrentView] = useState('home');
  const [categories, setCategories] = useState(defaultCategories);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('easy');
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [quizHistory, setQuizHistory] = useState([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      handleNextQuestion();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const fetchQuestions = async () => {
    setLoading(true);
    setError('');
    try {
      const url = `https://opentdb.com/api.php?amount=${questionCount}&category=${selectedCategory}&difficulty=${difficulty}&type=multiple`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.response_code !== 0) {
        throw new Error('Failed to fetch questions. Please try different settings.');
      }
      const formattedQuestions = data.results.map((q) => ({
        question: decodeHtml(q.question),
        correct: decodeHtml(q.correct_answer),
        options: [...q.incorrect_answers.map(decodeHtml), decodeHtml(q.correct_answer)].sort(
          () => Math.random() - 0.5
        ),
      }));
      setQuestions(formattedQuestions);
      setCurrentQuestion(0);
      setScore(0);
      setAnswers([]);
      setCurrentView('quiz');
      setTimeLeft(30);
      setTimerActive(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answer) => {
    if (showAnswer) return;
    setSelectedAnswer(answer);
  };

  const submitAnswer = () => {
    if (!selectedAnswer) return;
    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    if (isCorrect) setScore(score + 1);
    setAnswers([
      ...answers,
      {
        question: questions[currentQuestion].question,
        selected: selectedAnswer,
        correct: questions[currentQuestion].correct,
        isCorrect,
      },
    ]);
    setShowAnswer(true);
    setTimerActive(false);
    setTimeout(() => {
      handleNextQuestion();
    }, 2000);
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      setShowAnswer(false);
      setTimeLeft(30);
      setTimerActive(true);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const categoryName = categories.find((c) => c.id.toString() === selectedCategory)?.name || 'Unknown';
    const quizResult = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      category: categoryName,
      difficulty,
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
    };
    setQuizHistory([quizResult, ...quizHistory]);
    setCurrentView('results');
    setTimerActive(false);
  };

  const resetQuiz = () => {
    setCurrentView('home');
    setSelectedCategory('');
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setScore(0);
    setAnswers([]);
    setError('');
    setShowAnswer(false);
    setTimerActive(false);
  };

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return {
    currentView,
    setCurrentView,
    categories,
    selectedCategory,
    setSelectedCategory,
    difficulty,
    setDifficulty,
    questionCount,
    setQuestionCount,
    questions,
    currentQuestion,
    selectedAnswer,
    score,
    answers,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    quizHistory,
    showAnswer,
    timeLeft,
    timerActive,
    fetchQuestions,
    handleAnswerSelect,
    submitAnswer,
    resetQuiz,
    filteredCategories,
  };
};