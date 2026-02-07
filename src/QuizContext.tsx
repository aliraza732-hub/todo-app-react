import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// ===== TYPES =====
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  category: string;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number;
  isCorrect: boolean;
  timeSpent: number; // seconds
}

interface QuizContextType {
  // State
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  userAnswers: UserAnswer[];
  quizStarted: boolean;
  quizFinished: boolean;
  timeLeft: number; // seconds per question
  selectedOption: number | null;
  
  // Derived values
  currentQuestion: QuizQuestion;
  score: number;
  totalQuestions: number;
  progress: number; // percentage
  
  // Functions
  startQuiz: () => void;
  selectOption: (optionIndex: number) => void;
  submitAnswer: () => void;
  nextQuestion: () => void;
  restartQuiz: () => void;
  finishQuiz: () => void;
}

// ===== CREATE CONTEXT =====
const QuizContext = createContext<QuizContextType | undefined>(undefined);

// ===== CUSTOM HOOK =====
export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider');
  }
  return context;
}

// ===== QUIZ DATA =====
const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the output of typeof null in JavaScript?",
    options: ["null", "undefined", "object", "number"],
    correctAnswer: 2,
    category: "JavaScript"
  },
  {
    id: 2,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 1,
    category: "React"
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets"
    ],
    correctAnswer: 1,
    category: "CSS"
  },
  {
    id: 4,
    question: "Which of these is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Symbol"],
    correctAnswer: 2,
    category: "JavaScript"
  },
  {
    id: 5,
    question: "What is the purpose of the key prop in React?",
    options: [
      "To style components",
      "To identify elements in a list",
      "To pass data to components",
      "To create routes"
    ],
    correctAnswer: 1,
    category: "React"
  },
  {
    id: 6,
    question: "Which CSS property controls text size?",
    options: ["font-size", "text-size", "font-style", "text-style"],
    correctAnswer: 0,
    category: "CSS"
  },
  {
    id: 7,
    question: "What does the '===' operator do in JavaScript?",
    options: [
      "Assigns a value",
      "Compares values only",
      "Compares values and types",
      "Declares a variable"
    ],
    correctAnswer: 2,
    category: "JavaScript"
  },
  {
    id: 8,
    question: "Which hook would you use to access context in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 2,
    category: "React"
  },
  {
    id: 9,
    question: "How do you center a div horizontally with CSS?",
    options: [
      "text-align: center",
      "margin: 0 auto",
      "align: center",
      "center: true"
    ],
    correctAnswer: 1,
    category: "CSS"
  },
  {
    id: 10,
    question: "What is a closure in JavaScript?",
    options: [
      "A function that closes the browser",
      "A way to end a loop",
      "A function with access to outer scope",
      "A CSS property"
    ],
    correctAnswer: 2,
    category: "JavaScript"
  }
];

// ===== PROVIDER COMPONENT =====
interface QuizProviderProps {
  children: ReactNode;
}

export function QuizProvider({ children }: QuizProviderProps) {
  const [questions] = useState<QuizQuestion[]>(quizQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  // Timer effect
  useEffect(() => {
    if (!quizStarted || quizFinished || selectedOption !== null) {
      return; // Don't run timer if quiz not started, finished, or answer selected
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time's up! Auto-submit
          submitAnswer();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizStarted, quizFinished, selectedOption, currentQuestionIndex]);

  // Derived values
  const currentQuestion = questions[currentQuestionIndex];
  const score = userAnswers.filter(answer => answer.isCorrect).length;
  const totalQuestions = questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  // Functions
  const startQuiz = () => {
    setQuizStarted(true);
    setQuestionStartTime(Date.now());
  };

  const selectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const submitAnswer = () => {
    if (selectedOption === null) return;

    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    const isCorrect = selectedOption === currentQuestion.correctAnswer;

    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOption,
      isCorrect,
      timeSpent
    };

    setUserAnswers(prev => [...prev, answer]);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setTimeLeft(30);
      setQuestionStartTime(Date.now());
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizFinished(true);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuizStarted(false);
    setQuizFinished(false);
    setSelectedOption(null);
    setTimeLeft(30);
  };

  const value: QuizContextType = {
    // State
    questions,
    currentQuestionIndex,
    userAnswers,
    quizStarted,
    quizFinished,
    timeLeft,
    selectedOption,
    
    // Derived values
    currentQuestion,
    score,
    totalQuestions,
    progress,
    
    // Functions
    startQuiz,
    selectOption,
    submitAnswer,
    nextQuestion,
    restartQuiz,
    finishQuiz
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}