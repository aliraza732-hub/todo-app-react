// src/components/FilterButton.tsx

type Filter = 'all' | 'active' | 'completed';

interface FilterButtonProps {
  activeFilter: Filter;   
  onFilterChange: (filter: Filter) => void; 
}

export default function FilterButton({ activeFilter, onFilterChange }: FilterButtonProps) {
  const filters: { label: string; value: Filter; emoji: string }[] = [
    { label: 'All', value: 'all', emoji: '📋' },
    { label: 'Active', value: 'active', emoji: '🔄' },
    { label: 'Completed', value: 'completed', emoji: '✅' }
  ];

  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      marginBottom: '20px',
      padding: '6px',
      background: '#f8f9fa',
      borderRadius: '14px',
    }}>
      {filters.map(filter => {
        const isActive = activeFilter === filter.value;
        
        return (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            style={{
              flex: 1,
              padding: '10px 16px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              background: isActive
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'transparent',
              color: isActive ? 'white' : '#666',
              transition: 'all 0.2s',
              boxShadow: isActive
                ? '0 4px 12px rgba(102, 126, 234, 0.35)'
                : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
            onMouseOver={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = '#e8e8e8';
                e.currentTarget.style.color = '#333';
              }
            }}
            onMouseOut={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#666';
              }
            }}
          >
            <span>{filter.emoji}</span>
            <span>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}