const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function PencilIcon() {
  return (
    <svg {...base}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  )
}

export function TrashIcon() {
  return (
    <svg {...base}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
    </svg>
  )
}

export function PlusIcon() {
  return (
    <svg {...base}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

const small = { ...base, width: 14, height: 14, strokeWidth: 2.5 }

export function CheckIcon() {
  return (
    <svg {...small}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

// Bultiņa kolonnas virsrakstā: uz augšu (asc), uz leju (desc) vai abas (nav kārtots).
export function SortIcon({ dir }) {
  return (
    <svg {...small} className="sort-icon">
      {dir !== 'desc' && <path d="M8 9l4-4 4 4" />}
      {dir !== 'asc' && <path d="M8 15l4 4 4-4" />}
    </svg>
  )
}
