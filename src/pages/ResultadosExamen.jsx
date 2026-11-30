import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { scaleColor } from '../lib/escalaColor.js'
import { calificacionExamen } from '../lib/examen.js'

// Resultados de una evaluación técnica (encuesta con `examen: true`). La calificación viene de la función
// resultados_examen de Supabase: puntaje por evaluado y acierto por pregunta, sin revelar la clave.
const NIVELES = ['Básico', 'Intermedio', 'Avanzado']
const formatoFecha = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })

function Barra({ s, num, etiqueta, detalle, pct }) {
  const col = scaleColor(pct / 10)
  return (
    <div style={s.barRow}>
      <div style={s.barRowTop}>
        {num != null && <span style={s.barQNum}>{num}</span>}
        <span style={s.barQTexto}>{etiqueta}</span>
        {detalle && <span style={s.barCount}>{detalle}</span>}
        <span style={{ ...s.barValue, color: col.text }}>{pct}%</span>
      </div>
      <div style={s.barTrack}>
        <div style={{ ...s.barFill, width: `${pct}%`, background: col.active }} />
      </div>
    </div>
  )
}

export default function ResultadosExamen({ encuesta, s }) {
  const [filas, setFilas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [abierto, setAbierto] = useState(null)

  useEffect(() => {
    let cancelado = false
    setLoading(true)
    setError(null)
    setAbierto(null)
    supabase.rpc('resultados_examen', { p_encuesta: encuesta.id }).then(({ data, error: sbError }) => {
      if (cancelado) return
      if (sbError) {
        setError('No se pudieron cargar los resultados.')
        setFilas([])
      } else {
        setFilas(data || [])
      }
      setLoading(false)
    })
    return () => { cancelado = true }
  }, [encuesta.id])

  const preguntas = useMemo(() => encuesta.preguntas.filter((p) => p.tipo === 'alternativa'), [encuesta])

  const stats = useMemo(() => {
    // % de acierto de un grupo de preguntas: sobre todas las respuestas de todos los evaluados.
    const pctDe = (lista, quienes = filas) => {
      let ok = 0
      let tot = 0
      quienes.forEach((f) => lista.forEach((p) => { tot++; if (f.detalle?.[p.id]) ok++ }))
      return tot ? Math.round((ok / tot) * 100) : 0
    }
    const grupos = (clave, orden) => orden
      .map((nombre) => ({ nombre, preguntas: preguntas.filter((p) => p[clave] === nombre) }))
      .filter((g) => g.preguntas.length > 0)
    const porNivel = grupos('nivel', NIVELES)
    const temas = [...new Set(preguntas.map((p) => p.area))]
    const porTema = temas.length > 1 ? grupos('area', temas) : []

    const evaluados = filas
      .map((f) => ({ ...f, nota: calificacionExamen(f.correctas, f.total) }))
      .sort((a, b) => b.nota.puntaje - a.nota.puntaje)
    const promedio = evaluados.length
      ? Math.round(evaluados.reduce((a, f) => a + f.nota.puntaje, 0) / evaluados.length)
      : null

    return {
      evaluados, promedio, porNivel, porTema, pctDe,
      porPregunta: preguntas.map((p, i) => ({ p, num: i + 1, pct: pctDe([p]) })),
    }
  }, [filas, preguntas])

  if (loading) return <p style={s.info}>Cargando resultados...</p>
  if (error) return <p style={s.errorMsg}>{error}</p>

  return (
    <>
      <div style={s.statsRow}>
        <div style={s.statCard}>
          <div style={s.statValue}>{stats.evaluados.length}</div>
          <div style={s.statLabel}>Evaluados</div>
        </div>
        {stats.promedio != null && (
          <div style={s.statCard}>
            <div style={{ ...s.statValue, color: scaleColor(stats.promedio / 10).text }}>{stats.promedio}</div>
            <div style={s.statLabel}>Puntaje promedio (de 100)</div>
          </div>
        )}
      </div>

      {stats.evaluados.length === 0 && <div style={s.empty}>Aún no hay evaluaciones registradas.</div>}

      {stats.evaluados.length > 0 && (
        <>
          <section style={s.section}>
            <h2 style={s.sectionTitle}>Resultados por evaluado</h2>
            <p style={{ ...s.info, fontSize: 12, marginTop: -8, marginBottom: 14 }}>
              Toca un nombre para ver su detalle. Escala: 90–100 sobresaliente · 75–89 competente · 60–74 en desarrollo · 0–59 requiere reforzamiento.
            </p>
            <div style={s.barList}>
              {stats.evaluados.map((f, i) => {
                const col = scaleColor(f.nota.puntaje / 10)
                const fallidas = preguntas.map((p, j) => (f.detalle?.[p.id] ? null : j + 1)).filter(Boolean)
                const verDetalle = abierto === f.id
                return (
                  <div key={f.id}>
                    <button type="button" onClick={() => setAbierto(verDetalle ? null : f.id)} aria-expanded={verDetalle}
                      style={{ all: 'unset', display: 'block', width: '100%', cursor: 'pointer' }}>
                      <div style={s.barRowTop}>
                        <span style={s.barRank}>#{i + 1}</span>
                        <span style={s.barName}>
                          {f.nombre || 'Sin nombre'}
                          <span style={{ ...s.barCount, display: 'block', fontWeight: 600 }}>
                            {[f.cargo, f.enviado_en && formatoFecha.format(new Date(f.enviado_en))].filter(Boolean).join(' · ')}
                          </span>
                        </span>
                        <span style={{ ...s.barCount, color: col.text }}>{f.nota.nivel}</span>
                        <span style={{ ...s.barValue, color: col.text }}>{f.nota.puntaje}/100</span>
                      </div>
                      <div style={s.barTrack}>
                        <div style={{ ...s.barFill, width: `${f.nota.puntaje}%`, background: col.active }} />
                      </div>
                    </button>
                    {verDetalle && (
                      <div style={{ padding: '12px 4px 4px 30px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={s.barCount}>{f.correctas} de {f.total} correctas</div>
                        {[...stats.porNivel, ...stats.porTema].map((g) => (
                          <Barra key={g.nombre} s={s} etiqueta={g.nombre}
                            detalle={`${g.preguntas.filter((p) => f.detalle?.[p.id]).length}/${g.preguntas.length}`}
                            pct={stats.pctDe(g.preguntas, [f])} />
                        ))}
                        <div style={{ ...s.barQTexto, fontSize: 12 }}>
                          {fallidas.length ? `Preguntas falladas: ${fallidas.join(', ')}` : 'Respondió todas las preguntas correctamente.'}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>

          <section style={s.section}>
            <h2 style={s.sectionTitle}>Acierto por nivel</h2>
            <div style={s.barList}>
              {stats.porNivel.map((g) => (
                <Barra key={g.nombre} s={s} etiqueta={g.nombre} detalle={`${g.preguntas.length} preg.`} pct={stats.pctDe(g.preguntas)} />
              ))}
            </div>
          </section>

          {stats.porTema.length > 0 && (
            <section style={s.section}>
              <h2 style={s.sectionTitle}>Acierto por especialidad</h2>
              <div style={s.barList}>
                {stats.porTema.map((g) => (
                  <Barra key={g.nombre} s={s} etiqueta={g.nombre} detalle={`${g.preguntas.length} preg.`} pct={stats.pctDe(g.preguntas)} />
                ))}
              </div>
            </section>
          )}

          <section style={s.section}>
            <h2 style={s.sectionTitle}>Acierto por pregunta</h2>
            <div style={s.barList}>
              {stats.porPregunta.map(({ p, num, pct }) => (
                <Barra key={p.id} s={s} num={num} etiqueta={p.texto} pct={pct} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  )
}
