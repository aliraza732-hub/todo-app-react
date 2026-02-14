// src/components/TodoList.tsx
import { useTodoStore } from "../store/useTodoStore";
import FilterButton from "./FilterButton";
import TodoItem from "./TodoItem"; 

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export const TodoList = () => {
  const todoData = useTodoStore((state) => state.todos);
  const activeFilter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);
  const reorderTodos = useTodoStore((state) => state.reorderTodos);

  // Filter todos based on active filter
  const filteredTodos = todoData.filter(todo => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'active') return !todo.completed;
    if (activeFilter === 'completed') return todo.completed;
    return true;
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = filteredTodos.findIndex((todo) => todo.id === active.id);
      const newIndex = filteredTodos.findIndex((todo) => todo.id === over.id);
      reorderTodos(oldIndex, newIndex);
    }
  };

  // Extract IDs for SortableContext
  const filteredTodoIds = filteredTodos.map(todo => todo.id);

  return (
    <div>
      {/* Filter Buttons */}
      <FilterButton 
        activeFilter={activeFilter}
        onFilterChange={setFilter}
      />

      {/* ✅ DndKit Todo Items */}
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCenter} 
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={filteredTodoIds} 
          strategy={verticalListSortingStrategy}
        >
          <ul style={{ listStyle: 'none', padding: 0 }}> {/* ✅ Add ul for proper list */}
            <div style={{ marginBottom: '20px' }}>
              {filteredTodos.map(todo => (
                
                <SortableTodoWrapper key={todo.id} id={todo.id}>
                  <TodoItem
                    id={todo.id}
                    text={todo.text}
                    completed={todo.completed}
                  />
                </SortableTodoWrapper>
              ))}

              {/* Empty State */}
              {filteredTodos.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#bbb'
                }}>
                  <div style={{ fontSize: '64px', marginBottom: '16px' }}>
                    📝
                  </div>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#999',
                    margin: '0 0 8px 0'
                  }}>
                    {activeFilter === 'all' 
                      ? 'No todos yet!' 
                      : activeFilter === 'active'
                        ? 'No active todos!'
                        : 'No completed todos!'
                    }
                  </p>
                  <p style={{ fontSize: '14px', margin: 0, color: '#bbb' }}>
                    {activeFilter === 'all' && 'Add your first todo above 👆'}
                    {activeFilter === 'active' && 'All done! Great work! 🎉'}
                    {activeFilter === 'completed' && 'Complete some todos to see them here'}
                  </p>
                </div>
              )}
            </div>
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
};

const SortableTodoWrapper = ({ id, children }: { id: number; children: React.ReactNode }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: id.toString() }); 
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li 
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="sortable-todo"
    >
      {children}
    </li>
  );
};
