import { useEffect, useRef, useState } from 'react'
import { MAX_LENGTH, PRIORITIES } from '../todoReducer.js'
import { PencilIcon, TrashIcon } from './Icons.jsx'

const EXIT_MS = 420

function prefersReducedMotion() {
  return (
    typeof window.matchMedia !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function TodoItem({ todo, index, onToggle, onDelete, onEdit }) {
  const [leaving, setLeaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const deletedRef = useRef(false)
  const cancelEditRef = useRef(false)
  const editRef = useRef(null)

  function finishDelete() {
    if (deletedRef.current) return
    deletedRef.current = true
    onDelete(todo.id)
  }
  const finishDeleteRef = useRef(finishDelete)
  useEffect(() => {
    finishDeleteRef.current = finishDelete
  })

  function startDelete() {
    if (prefersReducedMotion()) finishDelete()
    else setLeaving(true)
  }

  // Rezerves taimeris, ja pārlūks nenosūta animationend notikumu.
  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => finishDeleteRef.current(), EXIT_MS + 100)
    return () => clearTimeout(timer)
  }, [leaving])

  useEffect(() => {
    if (editing) editRef.current?.select()
  }, [editing])

  function startEdit() {
    cancelEditRef.current = false
    setDraft(todo.text)
    setEditing(true)
  }

  function saveEdit() {
    if (!cancelEditRef.current && draft.trim() && draft.trim() !== todo.text) {
      onEdit(todo.id, draft)
    }
    setEditing(false)
  }

  function cancelEdit() {
    cancelEditRef.current = true
    setEditing(false)
  }

  const classes = ['todo-item', todo.done && 'is-done', leaving && 'is-leaving']
    .filter(Boolean)
    .join(' ')

  return (
    <li
      className={classes}
      style={{ '--i': Math.min(index, 8) }}
      onAnimationEnd={(event) => {
        if (event.animationName === 'item-out') finishDelete()
      }}
    >
      <div className="todo-clip">
        <div className="todo-row">
          <input
            type="checkbox"
            className="check"
            checked={todo.done}
            onChange={() => onToggle(todo.id)}
            aria-label={`Atzīmēt kā izpildītu: ${todo.text}`}
            disabled={leaving}
          />

          {editing ? (
            <input
              ref={editRef}
              className="input input-edit"
              value={draft}
              maxLength={MAX_LENGTH}
              onChange={(event) => setDraft(event.target.value)}
              onBlur={saveEdit}
              onKeyDown={(event) => {
                if (event.key === 'Enter') saveEdit()
                if (event.key === 'Escape') cancelEdit()
              }}
              aria-label="Labot uzdevumu"
            />
          ) : (
            <span className="todo-text" onDoubleClick={startEdit}>
              {todo.text}
            </span>
          )}

          <span className={`priority priority-${todo.priority}`}>
            {PRIORITIES[todo.priority]}
          </span>

          <div className="todo-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={startEdit}
              aria-label={`Labot: ${todo.text}`}
              title="Labot (vai dubultklikšķis uz teksta)"
              disabled={leaving || editing}
            >
              <PencilIcon />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn-danger"
              onClick={startDelete}
              aria-label={`Dzēst: ${todo.text}`}
              title="Dzēst"
              disabled={leaving}
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}
