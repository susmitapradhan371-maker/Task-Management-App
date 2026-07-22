function Dashboard() {
  return (
    <div className="card dashboard">
      <h2>Task Dashboard</h2>

      <input
        type="text"
        placeholder="Task Title"
      />

      <textarea
        placeholder="Task Description"
        rows="4"
      ></textarea>

      <input
        type="date"
      />

      <select>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button>
        Add Task
      </button>
    </div>
  );
}

export default Dashboard;