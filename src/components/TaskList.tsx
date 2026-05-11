import type { Task, FilterType } from '../types/task'
import TaskItem from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  filter: FilterType
  onToggleComplete: (id: number) => void
  onDeleteTask: (id: number) => void
  onEditTask: (id: number, newTitle: string) => void
}

export default function TaskList({
  tasks,
  filter,
  onToggleComplete,
  onDeleteTask,
  onEditTask,
}: TaskListProps) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-3">✨</div>
        <p className="text-gray-400 text-lg font-medium">No tasks yet</p>
        <p className="text-gray-400 text-sm">Add one to get started!</p>
      </div>
    )
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-3">
          {filter === 'completed' ? '🎉' : '🚀'}
        </div>
        <p className="text-gray-400 text-lg font-medium">
          {filter === 'completed' && 'No completed tasks'}
          {filter === 'active' && 'All caught up!'}
        </p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </ul>
  )
}
