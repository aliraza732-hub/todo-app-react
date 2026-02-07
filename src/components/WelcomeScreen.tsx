import { useQuizStore } from "../store/useQuizStore";

function WelcomeScreen() {
const startQuiz = useQuizStore((state) => state.startQuiz);


  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: '#667eea' }}>
        🧠 Quiz Master
      </h1>
      
      <p style={{ fontSize: '20px', color: '#666', margin: '20px 0' }}>
        Test your knowledge!
      </p>

      <button
      onClick={startQuiz}
        style={{
          background: '#667eea',
          color: 'white',
          border: 'none',
          padding: '15px 40px',
          fontSize: '18px',
          borderRadius: '10px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Start Quiz 🚀
      </button>
    </div>
  );
}

export default WelcomeScreen;
