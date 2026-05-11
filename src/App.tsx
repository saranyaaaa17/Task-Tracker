import { useState, useEffect } from 'react'
import type { Task, FilterType, Priority } from './types/task'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import './App.css'

const STORAGE_KEY = 'task-tracker-tasks'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterType>('all')
  const [nextId, setNextId] = useState(1)

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks)
        // Add default values for tasks that don't have new fields (migration)
        const migratedTasks = parsedTasks.map((t: any) => ({
          ...t,
          priority: t.priority || 'medium',
          createdAt: t.createdAt || new Date().toISOString(),
        }))
        setTasks(migratedTasks)
        // Set nextId based on the highest id in saved tasks
        if (migratedTasks.length > 0) {
          const maxId = Math.max(...migratedTasks.map((t: Task) => t.id))
          setNextId(maxId + 1)
        }
      } catch (error) {
        console.error('Failed to load tasks:', error)
      }
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // Add a new task
  const handleAddTask = (title: string, priority: Priority) => {
    const newTask: Task = {
      id: nextId,
      title,
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
    setNextId(nextId + 1)
  }

  // Toggle task completion status
  const handleToggleComplete = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Delete a task using filter
  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Edit a task
  const handleEditTask = (id: number, newTitle: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    )
  }

  // Clear all completed tasks
  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed))
  }

  // Calculate statistics
  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block mb-4">
            <span className="text-5xl">✓</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Task Tracker
          </h1>
          <p className="text-gray-600 text-lg">
            Organize your day, boost your productivity
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Task Form */}
          <TaskForm onAddTask={handleAddTask} />

          {/* Filter Bar */}
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            totalTasks={tasks.length}
            completedTasks={completedCount}
            activeTasks={activeCount}
            onClearCompleted={handleClearCompleted}
          />

          {/* Task List */}
          <TaskList
            tasks={tasks}
            filter={filter}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          {tasks.length > 0 && (
            <p>
              {activeCount} active · {completedCount} completed
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
