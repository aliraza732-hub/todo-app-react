// src/components/TodoItem.tsx
import { useState, useRef, useEffect } from 'react';
import { useTodoStore } from '../store/useTodoStore';

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoItem({ id, text, completed }: TodoItemProps) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const editTodo = useTodoStore((state) => state.editTodo);
  
  //  State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);
  
  //  Ref to focus input when editing
  const inputRef = useRef<HTMLInputElement>(null);

  //  Focus input when entering edit mode
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();  // Select all text
    }
  }, [isEditing]);

  //  Handle saving the edit
  const handleSave = () => {
    const trimmedText = editText.trim();
    
    if (trimmedText) {
      editTodo(id, trimmedText);
      setIsEditing(false);
    } else {
      // If empty, delete the todo
      deleteTodo(id);
    }
  };

  //  Handle canceling the edit
  const handleCancel = () => {
    setEditText(text);  // Reset to original text
    setIsEditing(false);
  };

  //  Handle keyboard events
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px 18px',
        marginBottom: '12px',
        background: completed
          ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
          : isEditing
            ? 'linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%)'  // Yellow when editing
            : 'white',
        border: `2px solid ${
          completed ? '#4caf50' : isEditing ? '#ffc107' : '#e0e0e0'
        }`,
        borderRadius: '14px',
        transition: 'all 0.3s',
        position: 'relative',
        boxShadow: isEditing 
          ? '0 4px 16px rgba(255, 193, 7, 0.3)'
          : '0 2px 8px rgba(0,0,0,0.06)'
      }}
      onMouseOver={(e) => {
        if (!isEditing) {
          e.currentTarget.style.transform = 'translateX(4px)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
        }
      }}
      onMouseOut={(e) => {
        if (!isEditing) {
          e.currentTarget.style.transform = 'translateX(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
        }
      }}
    >
      {/* Status Badge */}
      {completed && (
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
          color: 'white',
          padding: '3px 10px',
          borderRadius: '10px',
          fontSize: '11px',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}>
          ✓ DONE
        </div>
      )}

      {/* Edit Badge */}
      {isEditing && (
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
          color: 'white',
          padding: '3px 10px',
          borderRadius: '10px',
          fontSize: '11px',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}>
          ✏️ EDITING
        </div>
      )}

      {/* Custom Checkbox */}
      {!isEditing && (
        <div
          onClick={() => toggleTodo(id)}
          style={{
            width: '26px',
            height: '26px',
            minWidth: '26px',
            marginRight: '16px',
            borderRadius: '8px',
            border: `2px solid ${completed ? '#4caf50' : '#ccc'}`,
            background: completed
              ? 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)'
              : 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: completed
              ? '0 2px 8px rgba(76, 175, 80, 0.4)'
              : 'none'
          }}
        >
          {completed && (
            <span style={{
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              ✓
            </span>
          )}
        </div>
      )}

      {/* Todo Text or Edit Input */}
      {isEditing ? (
        // ✅ Edit Mode - Show Input
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}  // Save when clicking outside
          style={{
            flex: 1,
            fontSize: '16px',
            fontWeight: '500',
            padding: '8px 12px',
            border: '2px solid #ffc107',
            borderRadius: '8px',
            outline: 'none',
            background: 'white',
            marginRight: isEditing ? '16px' : '0'
          }}
        />
      ) : (
        // ✅ View Mode - Show Text
        <span
          onDoubleClick={() => setIsEditing(true)}
          style={{
            flex: 1,
            fontSize: '16px',
            fontWeight: '500',
            color: completed ? '#777' : '#333',
            textDecoration: completed ? 'line-through' : 'none',
            paddingRight: completed ? '60px' : '0',
            transition: 'all 0.3s',
            cursor: 'text',
            userSelect: 'none'
          }}
          title="Double-click to edit"
        >
          {text}
        </span>
      )}

      {/* Action Buttons */}
      {isEditing ? (
        // ✅ Edit Mode Buttons
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleSave}
            style={{
              background: '#4caf50',
              color: 'white',
              border: 'none',
              padding: '7px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#45a049';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#4caf50';
            }}
          >
            ✓ Save
          </button>
          
          <button
            onClick={handleCancel}
            style={{
              background: 'transparent',
              border: '2px solid #999',
              color: '#999',
              padding: '7px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#999';
              e.currentTarget.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#999';
            }}
          >
            ✕ Cancel
          </button>
        </div>
      ) : (
        // ✅ View Mode - Delete Button
        !completed && (
          <button
            onClick={() => deleteTodo(id)}
            style={{
              background: 'transparent',
              border: '2px solid #f44336',
              color: '#f44336',
              padding: '7px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f44336';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#f44336';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            🗑️ Delete
          </button>
        )
      )}
    </div>
  );
}