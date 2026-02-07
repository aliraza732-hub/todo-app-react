import { useEffect } from 'react';
import { useQuizStore } from '../store/useQuizStore';

function Timer() {
  // TODO: Get timeLeft from store
   const timeLeft = useQuizStore(state => state.timeLeft);

  // TODO: Get decrementTimer action
   const decrementTimer = useQuizStore(state => state.decrementTimer);

  // TODO: Get submitAnswer action (for auto-submit)
   const submitAnswer = useQuizStore(state => state.submitAnswer);

  // TODO: Use useEffect to run timer
    useEffect(() => {
  // Don't run timer if time is 0
  if (timeLeft <= 0) {
  // TODO: Auto-submit answer
  submitAnswer();
    return;
  }

  // TODO: Set interval to decrease timer every 1000ms (1 second)
  const interval = setInterval(() => {
    decrementTimer();
  }, 1000);

  // TODO: Cleanup function (clear interval)
  return () => clearInterval(interval);
    }, [timeLeft, decrementTimer, submitAnswer]);

  // Check if time is low
    const isLowTime = timeLeft <= 10;

  return (
    <div
      style={{
        padding: "10px 20px",
          background: isLowTime ? '#ffebee' : '#f8f9fa',
        borderRadius: "10px",
          border: isLowTime ? '2px solid #f44336' : '2px solid #e0e0e0',
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <span style={{ fontSize: "20px" }}>⏱️</span>
      <span
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: isLowTime ? '#f44336' : '#667eea'
        }}
      >
        {timeLeft}s
      </span>
    </div>
  );
}

export default Timer;
