import deleteIcon from '../assets/delete.png';
import { toast, Bounce } from 'react-toastify';

const TodoItem = ({ task, toggleTask, deleteTask }) => {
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

  const handleDelete = () => {
    deleteTask(task.id);
    toast.info('Task deleted successfully', { ...successToast });
  };
  return (
    <div className="mt-2 flex items-center justify-between p-2 border-b border-b-zinc-300">
      <div className="flex items-center gap-5">
        <input
          className="cursor-pointer"
          type="checkbox"
          checked={task.isComplete}
          onChange={() => toggleTask(task.id)}
        />
        <p className={task.isComplete ? 'text-gray-400 line-through' : ''}>
          {task.text}
        </p>
      </div>

      <button className="cursor-pointer">
        <img src={deleteIcon} onClick={handleDelete} />
      </button>
    </div>
  );
};

export default TodoItem;
