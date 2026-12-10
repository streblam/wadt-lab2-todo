// Uzdevumu saraksta stāvokļa loģika (tīras funkcijas, viegli testējamas).

export const PRIORITIES = {
  high: 'Augsta',
  medium: 'Vidēja',
  low: 'Zema',
}

export const FILTERS = {
  all: { label: 'Visi', test: () => true },
  active: { label: 'Aktīvie', test: (todo) => !todo.done },
  done: { label: 'Izpildītie', test: (todo) => todo.done },
}

export const MAX_LENGTH = 200

export function createTodo(text, priority = 'medium') {
  return {
    id: crypto.randomUUID(),
    text: text.trim().slice(0, MAX_LENGTH),
    done: false,
    priority: PRIORITIES[priority] ? priority : 'medium',
    createdAt: Date.now(),
  }
}

export function todoReducer(state, action) {
  switch (action.type) {
    case 'add': {
      if (!action.text || !action.text.trim()) return state
      return [createTodo(action.text, action.priority), ...state]
    }
    case 'toggle':
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo,
      )
    case 'edit': {
      const text = (action.text ?? '').trim().slice(0, MAX_LENGTH)
      if (!text) return state
      return state.map((todo) => (todo.id === action.id ? { ...todo, text } : todo))
    }
    case 'delete':
      return state.filter((todo) => todo.id !== action.id)
    case 'clearCompleted':
      return state.filter((todo) => !todo.done)
    default:
      return state
  }
}

// Pārbauda, vai no localStorage nolasītie dati izskatās pēc derīga uzdevuma.
export function isValidTodo(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    typeof value.text === 'string' &&
    typeof value.done === 'boolean'
  )
}
