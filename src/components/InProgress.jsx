export default function InProgress({ columnKey, tasks, deleteTask, moveTask }) {
  return (
    <div className="bg-yellow-50 rounded-lg border border-gray-200 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex-1 text-center text-lg font-semibold">In Progress</h2>
        <span className="text-sm text-gray-500">{tasks.length}</span>
      </div>
      {tasks.length === 0 ? (
        <p className="rounded-md bg-white p-4 text-center text-sm text-gray-500 shadow-sm">
          No tasks in this column
        </p>
      ) : null}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-md bg-white p-3 text-center shadow-sm">
            <h3 className="font-medium text-gray-900">{task.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{task.description}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="rounded bg-blue-500 px-3 py-1 text-sm text-white"
                onClick={() => moveTask(columnKey, 'todo', task.id)}
              >
                Back
              </button>
              <button
                type="button"
                className="rounded bg-green-600 px-3 py-1 text-sm text-white"
                onClick={() => moveTask(columnKey, 'done', task.id)}
              >
                Complete
              </button>
              <button
                type="button"
                className="rounded bg-red-500 px-3 py-1 text-sm text-white"
                onClick={() => deleteTask(columnKey, task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
