import { useQuizStore } from '../store/useQuizStore';

function ResultsScreen() {
  const userAnswers = useQuizStore(state => state.userAnswers);
  const questions = useQuizStore(state => state.questions);
  
  const score = userAnswers.filter(answer => answer.isCorrect).length;
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);
  const wrongAnswers = totalQuestions - score;
  const restartQuiz = useQuizStore(state => state.restartQuiz);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', margin: '0 0 10px 0' }}>
        🎉
      </h1>
      
      <h2 style={{ color: '#667eea', margin: '0 0 20px 0' }}>
        Quiz Complete!
      </h2>

      {/* Score Card */}
      <div style={{
        background: '#f5f5f5',
        borderRadius: '15px',
        padding: '30px',
        marginBottom: '20px',
        border: '2px solid #667eea'
      }}>
        <h3 style={{ color: '#333', margin: '0 0 15px 0' }}>Your Score</h3>
        <p style={{ fontSize: '48px', margin: '0', color: '#667eea', fontWeight: 'bold' }}>
          {score}/{totalQuestions}
        </p>
        <p style={{ fontSize: '32px', margin: '10px 0', color: '#764ba2', fontWeight: 'bold' }}>
          {percentage}%
        </p>
      </div>

      {/* Statistics */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        marginBottom: '30px',
        gap: '10px'
      }}>
        <div style={{
          flex: 1,
          padding: '20px',
          background: '#e8f5e9',
          borderRadius: '10px',
          border: '2px solid #4caf50'
        }}>
          <p style={{ margin: '0 0 10px 0', color: '#2e7d32', fontWeight: 'bold' }}>✅ Correct</p>
          <p style={{ fontSize: '24px', margin: '0', color: '#2e7d32', fontWeight: 'bold' }}>{score}</p>
        </div>
        
        <div style={{
          flex: 1,
          padding: '20px',
          background: '#ffebee',
          borderRadius: '10px',
          border: '2px solid #f44336'
        }}>
          <p style={{ margin: '0 0 10px 0', color: '#c62828', fontWeight: 'bold' }}>❌ Wrong</p>
          <p style={{ fontSize: '24px', margin: '0', color: '#c62828', fontWeight: 'bold' }}>{wrongAnswers}</p>
        </div>
      </div>

      {/* Restart Button */}
      <button 
       onClick={restartQuiz}
        style={{
          padding: '15px 30px',
          fontSize: '18px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          cursor: 'pointer',
          fontWeight: 'bold',
          width: '100%'
        }}
      >
        🔄 Try Again
      </button>
    </div>
  );
}

export default ResultsScreen;