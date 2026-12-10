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

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }
const collator = new Intl.Collator('lv', { sensitivity: 'base', numeric: true })

// Kolonnas, pēc kurām var kārtot. "asc" ir pirmais klikšķis uz kolonnas virsraksta,
// "desc" — otrais; trešais atgriež noklusējumu (jaunākie augšā, kā tie pievienoti).
// Vienādiem uzdevumiem paliek sākotnējā secība, jo Array.prototype.toSorted ir stabila.
export const SORTS = {
  status: {
    label: 'Izpilde',
    asc: 'neizpildītie vispirms',
    desc: 'izpildītie vispirms',
    compare: (a, b) => Number(a.done) - Number(b.done),
  },
  alpha: {
    label: 'Uzdevums',
    asc: 'A–Z',
    desc: 'Z–A',
    compare: (a, b) => collator.compare(a.text, b.text),
  },
  priority: {
    label: 'Prioritāte',
    asc: 'augstākā vispirms',
    desc: 'zemākā vispirms',
    compare: (a, b) => (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1),
  },
}

export const DEFAULT_SORT = { key: 'newest', dir: 'asc' }

// Klikšķis uz kolonnas: cita kolonna → asc, tā pati → desc, vēlreiz → noklusējums.
export function nextSort(current, key) {
  if (current.key !== key) return { key, dir: 'asc' }
  return current.dir === 'asc' ? { key, dir: 'desc' } : DEFAULT_SORT
}

export function sortTodos(todos, sort) {
  const compare = SORTS[sort.key]?.compare
  if (!compare) return todos
  return todos.toSorted(sort.dir === 'desc' ? (a, b) => compare(b, a) : compare)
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
