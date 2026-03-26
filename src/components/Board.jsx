import { useEffect, useReducer, useState } from 'react'
import Todo from './Todo'
import InProgress from './InProgress'
import Done from './Done'

const STORAGE_KEY = 'kanban-board'

const initialState = {
  todo: [],
  inProgress: [],
  done: [],
}

function boardReducer(state, action) {
  switch (action.type) {
    case 'LOAD_BOARD':
      return action.payload

    case 'ADD_TASK': {
      const { column, title, description } = action.payload

      const newTask = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
      }

      return {
        ...state,
        [column]: [...state[column], newTask],
      }
    }

    case 'EDIT_TASK': {
      const { column, taskId, title, description } = action.payload

      return {
        ...state,
        [column]: state[column].map((task) =>
          task.id === taskId
            ? {
                ...task,
                title: title.trim(),
                description: description.trim(),
              }
            : task,
        ),
      }
    }

    case 'DELETE_TASK': {
      const { column, taskId } = action.payload

      return {
        ...state,
        [column]: state[column].filter((task) => task.id !== taskId),
      }
    }

    case 'MOVE_TASK': {
      const { sourceColumn, destinationColumn, taskId } = action.payload

      const taskToMove = state[sourceColumn].find((task) => task.id === taskId)

      if (!taskToMove) {
        return state
      }

      return {
        ...state,
        [sourceColumn]: state[sourceColumn].filter((task) => task.id !== taskId),
        [destinationColumn]: [...state[destinationColumn], taskToMove],
      }
    }

    default:
      return state
  }
}

export default function Board() {
  const [board, dispatch] = useReducer(boardReducer, initialState)
  
  // Tracks when we've finished reading any saved board state from localStorage.
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedBoard = localStorage.getItem(STORAGE_KEY)

      if (savedBoard) {
        dispatch({
          type: 'LOAD_BOARD',
          payload: JSON.parse(savedBoard),
        })
      }
    } catch (error) {
      console.error('Failed to load board from localStorage:', error)
    } finally {
      // Allow saving only after the initial localStorage read has completed.
      setIsHydrated(true)
    }
  }, [])

  useEffect(() => {
    // Prevent the empty initial state from overwriting saved data on first render.
    if (!isHydrated) {
      return
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
    } catch (error) {
      console.error('Failed to save board to localStorage:', error)
    }
  }, [board, isHydrated])

  const addTask = (column, title, description) => {
    dispatch({
      type: 'ADD_TASK',
      payload: { column, title, description },
    })
  }

  const deleteTask = (column, taskId) => {
    dispatch({
      type: 'DELETE_TASK',
      payload: { column, taskId },
    })
  }

  const moveTask = (sourceColumn, destinationColumn, taskId) => {
    dispatch({
      type: 'MOVE_TASK',
      payload: { sourceColumn, destinationColumn, taskId },
    })
  }

  return (
    <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <Todo
          columnKey="todo"
          tasks={board.todo}
          addTask={addTask}
          deleteTask={deleteTask}
          moveTask={moveTask}
        />
        <InProgress
          columnKey="inProgress"
          tasks={board.inProgress}
          deleteTask={deleteTask}
          moveTask={moveTask}
        />
        <Done
          columnKey="done"
          tasks={board.done}
          deleteTask={deleteTask}
          moveTask={moveTask}
        />
      </div>
    </section>
  )
}

