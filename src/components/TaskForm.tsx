import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import type { Priority } from '../types/task'

interface TaskFormProps {
  onAddTask: (title: string, priority: Priority) => void
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (input.trim() === '') return

    onAddTask(input.trim(), priority)
    setInput('')
    setPriority('medium')
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md hover:shadow-lg active:scale-95"
        >
          Add Task
        </button>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-600">Priority:</label>
        <div className="flex gap-2">
          {(['low', 'medium', 'high'] as Priority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                priority === p
                  ? p === 'low'
                    ? 'bg-green-100 text-green-700 ring-2 ring-green-300'
                    : p === 'medium'
                    ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-300'
                    : 'bg-red-100 text-red-700 ring-2 ring-red-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </form>
  )
}

