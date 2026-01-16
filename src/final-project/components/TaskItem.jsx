function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <label className="checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={
            task.completed ? 'Mark task as active again' : 'Mark task complete'
          }
        />
        <span className="checkmark" aria-hidden="true" />
      </label>

      <div className="task-body">
        <p className="task-name">{task.name}</p>
        <p className="task-status">
          {task.completed ? 'Completed' : 'In progress'}
        </p>
      </div>

      <button type="button" className="delete-button" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}

export default TaskItem
