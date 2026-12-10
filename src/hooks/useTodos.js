import { useEffect, useReducer } from 'react'
import { isValidTodo, todoReducer } from '../todoReducer.js'

export const STORAGE_KEY = 'wadt-todo-v1'

function loadTodos() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(data)
      ? data.filter(isValidTodo).map((todo) => ({ priority: 'medium', ...todo }))
      : []
  } catch {
    return []
  }
}

// Uzdevumu saraksts, kas saglabājas pārlūkā arī pēc lapas pārlādes.
export function useTodos() {
  const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // Privātajā režīmā vai pilnā krātuvē saglabāšana var neizdoties — lietotne strādā tāpat.
    }
  }, [todos])

  return [todos, dispatch]
}
