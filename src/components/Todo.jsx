import { useState } from 'react'

export default function Todo({ columnKey, tasks, addTask, deleteTask, moveTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      return
    }

    addTask(columnKey, title, description)
    setTitle('')
    setDescription('')
  }

  return (
    <div className="bg-blue-50 rounded-lg border border-gray-200 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex-1 text-center text-lg font-semibold">To Do</h2>
        <span className="text-sm text-gray-500">{tasks.length}</span>
      </div>
      <form className="mb-4 space-y-3 rounded-md bg-white p-3 shadow-sm" onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Task title"
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Task description"
          rows="3"
          className="w-full resize-none rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="w-full rounded bg-blue-600 px-3 py-2 text-sm font-medium text-white"
        >
          Add Task
        </button>
      </form>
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
                className="rounded bg-yellow-500 px-3 py-1 text-sm text-white"
                onClick={() => moveTask(columnKey, 'inProgress', task.id)}
              >
                Start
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
