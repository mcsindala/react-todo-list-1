import TodoItem from './TodoItem';

const TodoList = ({ tasks, toggleTask, deleteTask }) => {
  return (
    <div className="px-5 mb-2">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          // id={task.id}
          // text={task.text}
          // isComplete={task.isComplete}
          deleteTask={deleteTask}
          task={task}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
};

export default TodoList;
