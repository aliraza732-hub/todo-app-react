import { useQuizStore } from './store/useQuizStore';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';  // Import it!

function App() {
  const quizStarted = useQuizStore(state => state.quizStarted);
  const quizFinished = useQuizStore(state => state.quizFinished);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        {!quizStarted && <WelcomeScreen />}
        {quizStarted && !quizFinished && <QuizScreen />}
        {quizFinished && <ResultsScreen />}  {/* Show it here! */}
      </div>
    </div>
  );
}

export default App;