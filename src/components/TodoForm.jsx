import { useState } from 'react';
import { toast, Bounce } from 'react-toastify';

const TodoForm = ({ addTask }) => {
  const [text, setText] = useState('');

  const successToast = {
    position: 'top-right',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'light',
    transition: Bounce,
  };
  const errorToast = {
    position: 'top-left',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'dark',
    transition: Bounce,
  };
  const handleAddTask = () => {
    if (text.trim() === '') {
      toast.error('Please enter a task!!!', { ...errorToast });
      return;
    }
    addTask(text);
    toast.success('Task added successfully', { ...successToast });
    setText(''); // Clear the input field
  };

  return (
    <div className="p-4 flex items-center justify-between gap-5">
      <input
        className="p-2 grow border-2 border-zinc-400 focus:border-purple-700 outline-none rounded-sm"
        type="text"
        placeholder="Enter your new task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAddTask}
        className="bg-purple-700 active:bg-purple-300 hover:bg-purple-950 text-white px-2.5 py-2 font-medium rounded-sm cursor-pointer"
      >
        + Add
      </button>
    </div>
  );
};

export default TodoForm;
