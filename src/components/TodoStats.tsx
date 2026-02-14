import { useTodoStore } from "../store/useTodoStore";


export default function TodoStats() {
  // Get data from store
  const todos = useTodoStore((state) => state.todos);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);

  // Calculate stats
  const itemsLeft = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const hasCompleted = completedCount > 0;
  const completionPercentage = totalCount > 0 
    ? Math.round((completedCount / totalCount) * 100) 
    : 0;

  return (
    <div>
      {/* Progress Bar */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '8px'
        }}>
          <span style={{ fontSize: '12px', color: '#999', fontWeight: '600' }}>
            PROGRESS
          </span>
          <span style={{ fontSize: '12px', color: '#667eea', fontWeight: '700' }}>
            {completionPercentage}%
          </span>
        </div>

        {/* Progress Track */}
        <div style={{
          width: '100%',
          height: '8px',
          background: '#e0e0e0',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          {/* Progress Fill */}
          <div style={{
            height: '100%',
            width: `${completionPercentage}%`,
            background: 'linear-gradient(90deg, #667eea 0%, #4caf50 100%)',
            borderRadius: '10px',
            transition: 'width 0.5s ease'
          }} />
        </div>
      </div>

      {/* Stats Row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 18px',
        background: '#f8f9fa',
        borderRadius: '12px'
      }}>
        {/* Items Left */}
        <span style={{
          fontSize: '14px',
          color: '#666',
          fontWeight: '500'
        }}>
          <strong style={{ color: '#667eea', fontSize: '16px' }}>
            {itemsLeft}
          </strong>
          {' '}{itemsLeft === 1 ? 'item' : 'items'} remaining
        </span>

        {/* Clear Completed Button */}
        {hasCompleted && (
          <button
            onClick={() => clearCompleted()}
            style={{
              background: 'transparent',
              border: '2px solid #f44336',
              color: '#f44336',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              padding: '7px 14px',
              borderRadius: '8px',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f44336';
              e.currentTarget.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#f44336';
            }}
          >
            🧹 Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
