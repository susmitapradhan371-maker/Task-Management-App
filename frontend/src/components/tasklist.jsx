function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <div className="card dashboard">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No Tasks Added</p>
      ) : (
        tasks.map((task, index) => (
          <div className="task" key={index}>
            <h3>{task.title}</h3>
            <p>Description: {task.description}</p>
            <p>Status: {task.status}</p>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

            <button onClick={() => completeTask(index)}>
              Complete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;