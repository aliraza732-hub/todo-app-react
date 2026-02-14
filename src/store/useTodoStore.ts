// src/store/useTodoStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
}

type Filter = 'all' | 'active' | 'completed';

interface TodoStore {
  todos: Todo[];
  filter: Filter;
  
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, newText: string) => void;
  setFilter: (filter: Filter) => void;
  clearCompleted: () => void;
  reorderTodos: (startIndex: number, endIndex: number) => void;
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      filter: 'all',
      
      addTodo: (text) => {
        const newTodo: Todo = {
          id: Date.now(),
          text: text.trim(),
          completed: false,
          createdAt: new Date().toISOString()
        };
        
        set(state => ({
          todos: [...state.todos, newTodo]
        }));
      },
      
      toggleTodo: (id) => {
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id 
              ? { ...todo, completed: !todo.completed }
              : todo
          )
        }));
      },
      
      deleteTodo: (id) => {
        set(state => ({
          todos: state.todos.filter(todo => todo.id !== id)
        }));
      },
      
      editTodo: (id, newText) => {
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id 
              ? { ...todo, text: newText.trim() }
              : todo
          )
        }));
      },
      
      reorderTodos: (startIndex, endIndex) => { // ✅ NEW
        set(state => {
          const todosCopy = [...state.todos];
          const [movedTodo] = todosCopy.splice(startIndex, 1);
          todosCopy.splice(endIndex, 0, movedTodo);
          return { todos: todosCopy };
        });
      },
      
      setFilter: (filter) => {
        set({ filter });
      },
      
      clearCompleted: () => {
        set(state => ({
          todos: state.todos.filter(todo => !todo.completed)
        }));
      }
    }),
    {
      name: 'todo-storage',
    }
  )
);
