export default function ViewToggle({ view, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Modo de vista">
      <button
        className={`view-toggle__btn ${view === 'lista' ? 'view-toggle__btn--active' : ''}`}
        onClick={() => onChange('lista')}
        aria-pressed={view === 'lista'}
      >
        Lista
      </button>
      <button
        className={`view-toggle__btn ${view === 'calendario' ? 'view-toggle__btn--active' : ''}`}
        onClick={() => onChange('calendario')}
        aria-pressed={view === 'calendario'}
      >
        Calendario
      </button>
    </div>
  )
}
