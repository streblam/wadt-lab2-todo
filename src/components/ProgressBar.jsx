export default function ProgressBar({ done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  const allDone = total > 0 && done === total

  return (
    <div className={`progress${allDone ? ' is-complete' : ''}`}>
      <div className="progress-label">
        <span>
          Izpildīti <strong>{done}</strong> no <strong>{total}</strong>
        </span>
        <span className="progress-percent">{allDone ? 'Viss izdarīts!' : `${percent}%`}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Izpildīto uzdevumu daļa"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
