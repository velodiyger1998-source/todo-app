import React from 'react';
import { useTodo } from '../context/TodoContext';
import TodoItem from '../components/TodoItem';

export const Home: React.FC = () => {

  const { 
    text, 
    filteredTasks, 
    setText, 
    setFilter, 
    addTask, 
    toggleTask, 
    deleteTask 
  } = useTodo();

  return (
    <div style={{ padding: '20px' }}>
      <input
        placeholder="введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            addTask();
          }
        }}
      />
      <button onClick={addTask}>Добавить</button>

      <div style={{ margin: '10px 0' }}>
        <button onClick={() => setFilter('all')}>Все</button>
        <button onClick={() => setFilter('active')}>Активные</button>
        <button onClick={() => setFilter('completed')}>Завершенные</button>
      </div>

      <ul>
        {filteredTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </ul>
    </div>
  );
};

