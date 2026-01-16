import { useMemo, useState } from 'react'
import Header from './final-project/components/Header.jsx'
import TaskInput from './final-project/components/TaskInput.jsx'
import TaskList from './final-project/components/TaskList.jsx'
import Footer from './final-project/components/Footer.jsx'
import './App.css'

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

function App() {
  const [tasks, setTasks] = useState([])

  const addTask = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setTasks((previous) => [
      ...previous,
      { id: createId(), name: trimmed, completed: false },
    ])
  }

  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((previous) => previous.filter((task) => task.id !== id))
  }

  const { total, completed } = useMemo(() => {
    const totalCount = tasks.length
    const completedCount = tasks.filter((task) => task.completed).length
    return { total: totalCount, completed: completedCount }
  }, [tasks])

  return (
    <div className="app-shell">
      <div className="glow" aria-hidden="true" />
      <div className="glow glow-bottom" aria-hidden="true" />

      <div className="app-card">
        <Header title="Focus Task Tracker" subtitle="Plan, do, celebrate." />

        <TaskInput onAddTask={addTask} />

        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />

        <Footer total={total} completed={completed} />
      </div>
    </div>
  )
}

export default App
