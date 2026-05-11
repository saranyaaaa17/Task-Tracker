import type { FilterType } from '../types/task'

interface FilterBarProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  totalTasks: number
  completedTasks: number
  activeTasks: number
  onClearCompleted: () => void
}

export default function FilterBar({
  filter,
  onFilterChange,
  totalTasks,
  completedTasks,
  activeTasks,
  onClearCompleted,
}: FilterBarProps) {
  const filters: FilterType[] = ['all', 'active', 'completed']

  return (
    <div className="mb-6 pb-6 border-b border-gray-200">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              filter === f
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Stats and Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Total:</span>
            <span className="font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded-full">
              {totalTasks}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Active:</span>
            <span className="font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              {activeTasks}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Completed:</span>
            <span className="font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              {completedTasks}
            </span>
          </div>
        </div>

        {completedTasks > 0 && (
          <button
            onClick={onClearCompleted}
            className="px-4 py-2 text-sm bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors font-medium"
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
  )
}

