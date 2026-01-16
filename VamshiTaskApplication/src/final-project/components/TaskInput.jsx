import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return

    onAddTask(trimmed)
    setValue('')
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-name">
        Task name
      </label>
      <input
        id="task-name"
        name="task"
        type="text"
        value={value}
        placeholder="What needs your focus?"
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
      />
      <button type="submit" aria-label="Add a new task">
        Add Task
      </button>
    </form>
  )
}

export default TaskInput
