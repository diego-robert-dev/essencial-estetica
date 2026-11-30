import { useState } from 'react'
import { useHorarios } from '../../hooks/useHorarios'
import Button from '../ui/Button'
import Input from '../ui/Input'

export default function HorariosManager() {
  const { horarios, updateHorario, loading } = useHorarios()
  const [nuevoSemana, setNuevoSemana] = useState('')
  const [nuevoSabado, setNuevoSabado] = useState('')
  const [errorSemana, setErrorSemana] = useState(null)
  const [errorSabado, setErrorSabado] = useState(null)

  const isValidTime = (time) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(time)

  async function handleAdd(clave, valor, setInput, setError) {
    if (!isValidTime(valor)) {
      setError('Formato inválido. Usa HH:MM (ej. 15:30)')
      return
    }
    const current = clave === 'horarios_semana' ? horarios.semana : horarios.sabado
    if (current.includes(valor)) {
      setError('Ese horario ya existe.')
      return
    }
    
    setError(null)
    const next = [...current, valor]
    const { error } = await updateHorario(clave, next)
    if (!error) {
      setInput('')
    } else {
      setError('Error al guardar en BD')
    }
  }

  async function handleRemove(clave, valorToRemove) {
    const current = clave === 'horarios_semana' ? horarios.semana : horarios.sabado
    const next = current.filter(h => h !== valorToRemove)
    await updateHorario(clave, next)
  }

  if (loading) return <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Cargando configuración de horarios...</p>

  return (
    <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', marginBottom: '2rem' }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Configuración de Horarios Disponibles</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
        Agrega o elimina los bloques horarios que los clientes verán al agendar.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Lunes a Viernes */}
        <div>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', fontWeight: 600 }}>Lunes a Viernes</h4>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <Input 
              type="time" 
              value={nuevoSemana} 
              onChange={e => setNuevoSemana(e.target.value)}
              style={{ flex: 1 }}
            />
            <Button 
              onClick={() => handleAdd('horarios_semana', nuevoSemana, setNuevoSemana, setErrorSemana)}
              variant="primary"
            >
              Añadir
            </Button>
          </div>
          {errorSemana && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>{errorSemana}</p>}
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {horarios.semana.map(h => (
              <span key={h} style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--color-bg-muted)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.9rem' }}>
                {h}
                <button 
                  onClick={() => handleRemove('horarios_semana', h)}
                  style={{ marginLeft: '0.5rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Sábados */}
        <div>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', fontWeight: 600 }}>Sábados</h4>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <Input 
              type="time" 
              value={nuevoSabado} 
              onChange={e => setNuevoSabado(e.target.value)}
              style={{ flex: 1 }}
            />
            <Button 
              onClick={() => handleAdd('horarios_sabado', nuevoSabado, setNuevoSabado, setErrorSabado)}
              variant="primary"
            >
              Añadir
            </Button>
          </div>
          {errorSabado && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>{errorSabado}</p>}
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {horarios.sabado.map(h => (
              <span key={h} style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--color-bg-muted)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.9rem' }}>
                {h}
                <button 
                  onClick={() => handleRemove('horarios_sabado', h)}
                  style={{ marginLeft: '0.5rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
