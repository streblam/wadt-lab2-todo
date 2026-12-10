import { useRef, useState } from 'react'
import { MAX_LENGTH, PRIORITIES } from '../todoReducer.js'
import { PlusIcon } from './Icons.jsx'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    if (!text.trim()) {
      setError(true)
      setShake(true)
      inputRef.current?.focus()
      return
    }
    onAdd(text, priority)
    setText('')
    setError(false)
    inputRef.current?.focus()
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-todo" className="field-label">
        Jauns uzdevums
      </label>
      <div className="form-row">
        <input
          id="new-todo"
          ref={inputRef}
          className={`input${shake ? ' is-shaking' : ''}`}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            if (error) setError(false)
          }}
          onAnimationEnd={() => setShake(false)}
          placeholder="piem., Iesniegt 2. laboratorijas darbu"
          maxLength={MAX_LENGTH}
          autoComplete="off"
          aria-invalid={error}
          aria-describedby={error ? 'new-todo-error' : undefined}
        />
        <select
          className="select"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Prioritāte"
        >
          {Object.entries(PRIORITIES).map(([value, label]) => (
            <option key={value} value={value}>
              {label} prioritāte
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">
          <PlusIcon />
          Pievienot
        </button>
      </div>
      {error && (
        <p id="new-todo-error" className="field-error" role="alert">
          Ieraksti uzdevuma tekstu, lai to pievienotu.
        </p>
      )}
    </form>
  )
}
