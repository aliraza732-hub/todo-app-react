import { create } from 'zustand';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}


// Sample questions data
const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the output of typeof null in JavaScript?",
    options: ["null", "undefined", "object", "number"],
    correctAnswer: 2,
    category: "JavaScript",
  },
  {
    id: 2,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 1,
    category: "React",
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
    correctAnswer: 0,
    category: "CSS",
  },
  {
    id: 4,
    question: "Which HTML element is used to define the title of a document?",
    options: ["<header>", "<title>", "<head>", "<meta>"],
    correctAnswer: 1,
    category: "HTML",
  }
  
];
interface UserAnswer {
  questionId: number;
  selectedOption: number;
  isCorrect: boolean;
}


interface QuizStore {
  quizStarted: boolean;
  questions: Question[];
  currentQuestionIndex: number;
  selectedOption: number | null;
  userAnswers: UserAnswer[];
  quizFinished: boolean;
    timeLeft: number;



  // actions
  startQuiz: () => void;
  selectOption: (optionIndex: number) => void;
  submitAnswer: () => void;
  nextQuestion: () => void;
  finishQuiz: () => void;
  restartQuiz: () => void;
  decrementTimer: () => void;  // NEW!
  resetTimer: () => void;       // NEW!
}

export const useQuizStore = create<QuizStore>((set, get) => ({
  // state
  quizStarted: false,
  questions: sampleQuestions,
  currentQuestionIndex: 0,
  selectedOption: null,
  userAnswers: [],
  quizFinished: false,
  timeLeft: 30, // 30 seconds per question
    // NEW! Decrease timer by 1 second
  decrementTimer: () => {
    set(state => ({ timeLeft: state.timeLeft - 1 }));
  },
  
  // NEW! Reset timer to 30 seconds
  resetTimer: () => {
    set({ timeLeft: 30 });
  },


  // actions
  startQuiz: () => set({
    quizStarted: true,
  }),
  selectOption: (optionIndex: number) => {
    set(
      {selectedOption: optionIndex}
    )
  },
  submitAnswer: () => {
    const {selectedOption, currentQuestionIndex, questions} = get();

    // Don't submit if no option is selected
    if (selectedOption === null) {
      console.log('No option selected!');
      return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correctAnswer;

       console.log('Submitting answer...');
    console.log('Selected:', selectedOption);
    console.log('Correct answer:', currentQuestion.correctAnswer);
    console.log('Is correct:', isCorrect);

    // create answer record
    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOption: selectedOption,
      isCorrect: isCorrect,
    }

    // add to useranswer array
    set((state) => ({
      userAnswers: [...state.userAnswers, answer],
    }))
  },
   // Update nextQuestion to reset timer
  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    
    if (currentQuestionIndex < questions.length - 1) {
      set({
        currentQuestionIndex: currentQuestionIndex + 1,
        selectedOption: null,
        timeLeft: 30  // Reset timer for new question
      });
    } else {
      set({ quizFinished: true });
    }
  },
  
  restartQuiz: () => set({
    quizStarted: true,
    currentQuestionIndex: 0,
    selectedOption: null,
    userAnswers: [],
    quizFinished: false,
    timeLeft: 30, // reset timer
  }),
  
  finishQuiz: () => set({ quizFinished: true })
}))