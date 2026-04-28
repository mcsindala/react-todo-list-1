import { useState } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';

const TodoApp = () => {
  
  const [tasks, setTasks] = useState([]); // An empty array of tasks initially

  const addTask = (inputText) => {
    const newTask = {
      id: Date.now(), //set a unique id for each task because of the key attribute in react lists
      text: inputText,
      isComplete: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    // Spread the contents of the initial task list and add the new task item

  };

  const toggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, isComplete: !task.isComplete };
        }
        return task;
      })
    );
  };

  const deleteTask = (taskId) => {
    // tasks.filter((task) => task.id !== taskId);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="bg-white w-100 flex flex-col rounded-md mt-14 pb-8 min-h-50 max-h-125 overflow-y-auto shadow-xl/30">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-300 rounded-t-md">
        <h1 className="text-purple-950 text-3xl">My Todo List</h1>
      </div>
      <TodoForm addTask={addTask} />
      <TodoList tasks={tasks} deleteTask={deleteTask} toggleTask={toggleTask} />
    </div>
  );
};

export default TodoApp;
