import { SORTS, nextSort } from '../todoReducer.js'
import { CheckIcon, SortIcon } from './Icons.jsx'

// Kolonnu virsraksti virs saraksta. Klikšķis kārto pēc tās kolonnas:
// 1. klikšķis — augoši, 2. — dilstoši, 3. — atpakaļ uz "jaunākie augšā".
export default function SortHeader({ sort, onChange }) {
  function column(key, className, content) {
    const info = SORTS[key]
    const active = sort.key === key
    const next = nextSort(sort, key)
    const hint = next.key === key ? `kārtot: ${info[next.dir]}` : 'noņemt kārtošanu'

    return (
      <button
        type="button"
        className={`col-sort ${className}`}
        aria-label={active ? `${info.label}, kārtots: ${info[sort.dir]}` : info.label}
        aria-pressed={active}
        title={`${info.label} — ${hint}`}
        onClick={() => onChange(next)}
      >
        {content}
        <SortIcon dir={active ? sort.dir : null} />
      </button>
    )
  }

  return (
    <div className="list-head" role="group" aria-label="Kārtot sarakstu">
      {column('status', 'col-status', <CheckIcon />)}
      {column('alpha', 'col-text', SORTS.alpha.label)}
      {column(
        'priority',
        'col-priority',
        <>
          <span className="label-full">{SORTS.priority.label}</span>
          <span className="label-short">Prior.</span>
        </>,
      )}
      <span className="col-actions" aria-hidden="true" />
    </div>
  )
}
