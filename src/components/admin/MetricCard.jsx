export default function MetricCard({ titulo, valor, variacion, icono }) {
  const positive = variacion >= 0

  return (
    <div className="metric-card">
      <div className="metric-card__top">
        <span className="metric-card__icon" aria-hidden="true">{icono}</span>
        <span className={`metric-card__variacion ${positive ? 'metric-card__variacion--up' : 'metric-card__variacion--down'}`}>
          {positive ? '↑' : '↓'} {Math.abs(variacion)}%
        </span>
      </div>
      <p className="metric-card__titulo">{titulo}</p>
      <p className="metric-card__valor">{valor}</p>
    </div>
  )
}
