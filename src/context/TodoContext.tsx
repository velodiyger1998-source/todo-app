import React, { createContext, useState,useEffect,useContext } from 'react';  


export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type FilterType = "all" | "active" | "completed";

interface TodoContextProps {
  tasks: Task[];
  filter: FilterType;
  text: string;
  filteredTasks: Task[];
  setText: (text: string) => void;
  setFilter: (filter: FilterType) => void;
  addTask: () => void; 
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
}


const TodoContext = createContext<TodoContextProps | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [text, setText] = useState<string>("");

  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("todos");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

   const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(): void {
    if (text.trim() === "") return;
    const newTask: Task = {
      id: Date.now(),
      title: text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setText("");
  }

  function deleteTask(id: number): void {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id: number): void {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  
  return (
    <TodoContext.Provider
      value={{
        tasks,
        filter,
        text,
        filteredTasks,
        setText,
        setFilter,
        addTask,
        deleteTask,
        toggleTask,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

// ЗАЧЕМ ЭТО: Наш собственный хук useTodo. 
// Мы будем вызывать его в компонентах вместо стандартного useContext.
export const useTodo = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodo должен использоваться внутри TodoProvider");
  }
  return context; 
};
