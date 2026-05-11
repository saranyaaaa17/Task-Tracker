import { useState } from 'react'
import type { Task } from '../types/task'

interface TaskItemProps {
  task: Task
  onToggleComplete: (id: number) => void
  onDeleteTask: (id: number) => void
  onEditTask: (id: number, newTitle: string) => void
}

export default function TaskItem({
  task,
  onToggleComplete,
  onDeleteTask,
  onEditTask,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)

  const handleSaveEdit = () => {
    if (editValue.trim() === '') return
    onEditTask(task.id, editValue.trim())
    setIsEditing(false)
  }

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'low':
        return 'bg-green-50 border-green-200 hover:border-green-300'
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 hover:border-yellow-300'
      case 'high':
        return 'bg-red-50 border-red-200 hover:border-red-300'
    }
  }

  const getPriorityBadge = () => {
    switch (task.priority) {
      case 'low':
        return 'bg-green-100 text-green-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'high':
        return 'bg-red-100 text-red-700'
    }
  }

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <li
      className={`flex items-center gap-3 p-4 border rounded-lg transition-all duration-200 ${getPriorityColor()} ${
        task.completed ? 'opacity-75' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        className="w-5 h-5 text-blue-500 rounded cursor-pointer flex-shrink-0"
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="flex-1 px-2 py-1 border border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              onClick={handleSaveEdit}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 text-sm bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div>
            <span
              className={`block text-left ${
                task.completed
                  ? 'line-through text-gray-400'
                  : 'text-gray-800 font-medium'
              }`}
            >
              {task.title}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${getPriorityBadge()}`}
              >
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
              <span className="text-xs text-gray-500">{formattedDate}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-shrink-0">
        {!isEditing && !task.completed && (
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition-colors"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onDeleteTask(task.id)}
          className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
        >
          Delete
        </button>
      </div>
    </li>
  )
}

