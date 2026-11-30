import { useEffect } from 'react'
import { useServicios } from '../../hooks/useServicios'
import { useCategoriasServicios } from '../../hooks/useCategoriasServicios'
import { formatCLP } from '../../utils/formatCLP'

export default function ServiceSelector({ selectedId, onSelect, categoryFilter }) {
  const { servicios, loading: loadingServicios } = useServicios()
  const { categorias, loading: loadingCats } = useCategoriasServicios()

  const loading = loadingServicios || loadingCats

  // Agrupar servicios por categoría
  const serviciosAgrupados = servicios.reduce((acc, servicio) => {
    const catId = servicio.categoria_id || 'sin_categoria'
    if (!acc[catId]) {
      acc[catId] = []
    }
    acc[catId].push(servicio)
    return acc
  }, {})

  const categoriasMostrar = categoryFilter 
    ? categorias.filter(c => c.id === categoryFilter)
    : categorias

  // Auto-select first service if categoryFilter is present and no service is selected
  useEffect(() => {
    if (!loading && categoryFilter && !selectedId) {
      const serviciosDeCat = serviciosAgrupados[categoryFilter]
      if (serviciosDeCat && serviciosDeCat.length > 0) {
        onSelect(serviciosDeCat[0])
      }
    }
  }, [loading, categoryFilter, selectedId, serviciosAgrupados, onSelect])

  return (
    <div className="service-selector">
      <label htmlFor="servicio-select" className="service-selector__label">
        TRATAMIENTO
      </label>
      <div className="service-selector__wrap">
        <select
          id="servicio-select"
          className="service-selector__select"
          value={selectedId ?? ''}
          disabled={loading}
          onChange={(e) => {
            const found = servicios.find((s) => s.id === e.target.value)
            onSelect(found ?? null)
          }}
        >
          <option value="">{loading ? 'Cargando servicios…' : 'Selecciona un servicio'}</option>
          
          {categoriasMostrar.map(cat => {
            const serviciosDeCat = serviciosAgrupados[cat.id]
            if (!serviciosDeCat || serviciosDeCat.length === 0) return null
            
            return (
              <optgroup key={cat.id} label={cat.nombre}>
                {serviciosDeCat.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre} — {s.duracion_min} min · {formatCLP(s.precio)}
                  </option>
                ))}
              </optgroup>
            )
          })}

          {!categoryFilter && serviciosAgrupados['sin_categoria'] && serviciosAgrupados['sin_categoria'].length > 0 && (
            <optgroup label="Otros Servicios">
              {serviciosAgrupados['sin_categoria'].map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre} — {s.duracion_min} min · {formatCLP(s.precio)}
                </option>
              ))}
            </optgroup>
          )}

        </select>
        <span className="service-selector__arrow" aria-hidden="true">›</span>
      </div>
    </div>
  )
}
