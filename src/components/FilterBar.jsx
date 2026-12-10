import { FILTERS } from '../todoReducer.js'

export default function FilterBar({ filter, counts, onChange, onClearCompleted }) {
  return (
    <div className="filter-bar">
      <div className="segmented" role="group" aria-label="Rādīt uzdevumus">
        {Object.entries(FILTERS).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            className="segment"
            aria-pressed={filter === key}
            onClick={() => onChange(key)}
          >
            {label}
            <span className="count">{counts[key]}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn btn-ghost"
        onClick={onClearCompleted}
        disabled={counts.done === 0}
      >
        Notīrīt izpildītos
      </button>
    </div>
  )
}
