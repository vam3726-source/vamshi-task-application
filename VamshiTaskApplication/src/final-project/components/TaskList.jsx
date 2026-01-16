import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (!tasks.length) {
    return (
      <section className="task-list empty">
        <p className="empty-state">
          No tasks yet. Start with one small step to build momentum.
        </p>
      </section>
    )
  }

  return (
    <section className="task-list">
      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
          />
        ))}
      </ul>
    </section>
  )
}

export default TaskList
