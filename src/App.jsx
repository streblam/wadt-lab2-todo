import { useState } from 'react'
import FilterBar from './components/FilterBar.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import SortHeader from './components/SortHeader.jsx'
import TodoForm from './components/TodoForm.jsx'
import TodoItem from './components/TodoItem.jsx'
import { useSort } from './hooks/useSort.js'
import { useTodos } from './hooks/useTodos.js'
import { FILTERS, sortTodos } from './todoReducer.js'
import './App.css'

const EMPTY_TEXT = {
  all: 'Saraksts ir tukšs. Pievieno pirmo uzdevumu augstāk.',
  active: 'Nav aktīvu uzdevumu — viss izdarīts.',
  done: 'Vēl nav neviena izpildīta uzdevuma.',
}

function formatToday() {
  const text = new Date().toLocaleDateString('lv-LV', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  // Tikai pirmais burts lielais: "Ceturtdiena, 10. decembris"
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export default function App() {
  const [todos, dispatch] = useTodos()
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useSort()

  const counts = {
    all: todos.length,
    active: todos.filter(FILTERS.active.test).length,
    done: todos.filter(FILTERS.done.test).length,
  }
  const visible = sortTodos(todos.filter(FILTERS[filter].test), sort)

  return (
    <div className="page">
      <main className="card">
        <header className="header">
          <p className="eyebrow">{formatToday()}</p>
          <h1>Mani uzdevumi</h1>
        </header>

        <TodoForm onAdd={(text, priority) => dispatch({ type: 'add', text, priority })} />

        <ProgressBar done={counts.done} total={counts.all} />

        <FilterBar
          filter={filter}
          counts={counts}
          onChange={setFilter}
          onClearCompleted={() => dispatch({ type: 'clearCompleted' })}
        />

        {visible.length === 0 ? (
          <p className="empty" key={filter}>
            {EMPTY_TEXT[filter]}
          </p>
        ) : (
          <>
            <SortHeader sort={sort} onChange={setSort} />
            {/* Mainot kārtošanu, saraksts parādās no jauna ar to pašu pakāpenisko
                ieslīdēšanas animāciju kā lapas ielādē. */}
            <ul className="todo-list" aria-label="Uzdevumu saraksts" key={`${sort.key}-${sort.dir}`}>
              {visible.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  index={index}
                  onToggle={(id) => dispatch({ type: 'toggle', id })}
                  onDelete={(id) => dispatch({ type: 'delete', id })}
                  onEdit={(id, text) => dispatch({ type: 'edit', id, text })}
                />
              ))}
            </ul>
          </>
        )}

        <p className="hint">Dubultklikšķis uz uzdevuma teksta to labo. Saraksts saglabājas pārlūkā.</p>
      </main>
      <footer className="footer">WADT · 2. laboratorijas darbs · 10. variants</footer>
    </div>
  )
}
