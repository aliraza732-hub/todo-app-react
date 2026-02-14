// src/App.tsx
import { TodoList } from './components/TodoList';
import TodoInput from './components/TodoInput';
import TodoStats from './components/TodoStats';

function App() {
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
        maxWidth: '600px',
        width: '100%',
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#667eea',
            margin: '0 0 8px 0'
          }}>
            ✅ My Todo List
          </h1>
          <p style={{ 
            color: '#999', 
            margin: 0,
            fontSize: '14px'
          }}>
            Stay organized, get things done!
          </p>
        </div>

        {/* Input */}
        <TodoInput />

        {/* Todo List */}
        <TodoList />

        {/* Stats */}
        <TodoStats />
        
      </div>
    </div>
  );
}

export default App;