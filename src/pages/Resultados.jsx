import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import encuestas from '../encuestas/index.js'
import { supabase } from '../lib/supabase.js'
import { notaEn10, scaleColor } from '../lib/escalaColor.js'
import ResultadosExamen from './ResultadosExamen.jsx'

const NOMBRE_CAMPO = {
  supervisor: 'supervisores',
  contratista: 'contratistas',
  lider: 'líderes',
}

// Campos que identifican a quién se evalúa (no son comentarios abiertos aunque sean texto).
const CAMPOS_IDENTIFICADORES = ['supervisor', 'obra', 'contratista', 'lider']

// Ranking consolidado: agrupa varias encuestas (de distintos meses) que evalúan
// al mismo tipo de persona o área, para un ranking único acumulado.
const RANKING_GROUPS = [
  {
    key: 'supervisores',
    titulo: 'Supervisores de obra',
    modo: 'campo',
    campo: 'supervisor',
    encuestaIds: ['contratistas-supervisores', 'contratistas-supervisores-julio', 'contratistas-supervisores-agosto', 'contratistas-supervisores-septiembre', 'contratistas-supervisores-octubre', 'contratistas-supervisores-noviembre'],
  },
  {
    key: 'ssoma',
    titulo: 'Supervisores SSOMA',
    modo: 'campo',
    campo: 'supervisor',
    encuestaIds: ['contratistas-ssoma', 'contratistas-ssoma-julio', 'contratistas-ssoma-agosto', 'contratistas-ssoma-septiembre', 'contratistas-ssoma-octubre', 'contratistas-ssoma-noviembre'],
  },
  {
    key: 'friopacking',
    titulo: 'Grupo Friopacking (por área)',
    modo: 'seccion',
    encuestaIds: ['contratistas-friopacking', 'contratistas-friopacking-julio', 'contratistas-friopacking-agosto', 'contratistas-friopacking-septiembre', 'contratistas-friopacking-octubre', 'contratistas-friopacking-noviembre'],
  },
  {
    key: 'operaciones-soporte',
    titulo: 'Áreas de soporte evaluadas por Operaciones',
    modo: 'seccion',
    encuestaIds: ['operaciones-areas-soporte-octubre'],
  },
  {
    key: 'operaciones-grupo',
    titulo: 'Grupo Friopacking evaluado por los Supervisores',
    modo: 'seccion',
    encuestaIds: ['operaciones-areas-soporte-noviembre'],
  },
  {
    key: 'contratistas',
    titulo: 'Contratistas evaluados por SSOMA',
    modo: 'campo',
    campo: 'contratista',
    encuestaIds: ['ssoma-contratistas', 'ssoma-contratistas-agosto'],
  },
]

const MES_ORDEN = ['Diciembre', 'Noviembre', 'Octubre', 'Septiembre', 'Agosto', 'Julio', 'Junio']

function agruparEncuestasPorMes(lista) {
  const grupos = new Map()
  lista.forEach((enc) => {
    const mes = enc.mes || 'Otras'
    if (!grupos.has(mes)) grupos.set(mes, [])
    grupos.get(mes).push(enc)
  })
  const ordenados = [
    ...MES_ORDEN.filter((m) => grupos.has(m)),
    ...Array.from(grupos.keys()).filter((m) => !MES_ORDEN.includes(m)),
  ]
  return ordenados.map((mes) => [mes, grupos.get(mes)])
}

// Preguntas de escala que no son 1–10 (p. ej. clima laboral 1–5), por encuesta.
const ESCALAS_NO_10 = new Map(encuestas.map((e) => [
  e.id,
  e.preguntas.filter((p) => p.tipo === 'escala' && (p.min !== 1 || p.max !== 10)),
]).filter(([, lista]) => lista.length > 0))

// Lleva esas respuestas a su equivalente 1–10 al cargarlas, para que promedios,
// puntajes /100 y colores sigan valiendo igual para todas las encuestas.
function normalizarFila(fila) {
  const escalas = ESCALAS_NO_10.get(fila.encuesta_id)
  if (!escalas || !fila.respuestas) return fila
  const respuestas = { ...fila.respuestas }
  escalas.forEach((p) => {
    if (typeof respuestas[p.id] === 'number') respuestas[p.id] = notaEn10(respuestas[p.id], p.min, p.max)
  })
  return { ...fila, respuestas }
}

function score100(promedio) {
  return Math.round(promedio * 10)
}

function construirMapaSeccion(encuesta) {
  const mapa = {}
  let actual = null
  encuesta.preguntas.forEach((p) => {
    if (p.tipo === 'seccion') actual = p.texto
    // Si la pregunta indica su `area`, manda sobre la sección (secciones por tema que mezclan áreas).
    else if (p.tipo === 'escala' && (p.area || actual)) mapa[p.id] = p.area || actual
  })
  return mapa
}

function calcularRankingGrupo(grupo, filasGrupo) {
  if (grupo.modo === 'campo') {
    const mapa = new Map()
    filasGrupo.forEach((f) => {
      const crudo = f.respuestas?.[grupo.campo]
      const nombre = (crudo || '').toString().trim() || 'Sin especificar'
      if (!mapa.has(nombre)) mapa.set(nombre, [])
      mapa.get(nombre).push(f)
    })
    return Array.from(mapa.entries())
      .map(([nombre, filas]) => {
        const valores = []
        filas.forEach((f) => Object.values(f.respuestas || {}).forEach((v) => {
          if (typeof v === 'number') valores.push(v)
        }))
        const promedio = valores.length ? valores.reduce((a, b) => a + b, 0) / valores.length : 0
        return { nombre, cantidad: filas.length, unidad: 'evaluaciones', promedio }
      })
      .sort((a, b) => b.promedio - a.promedio)
  }

  // modo 'seccion': agrupa por área en lugar de por persona
  const mapasPorEncuesta = {}
  grupo.encuestaIds.forEach((id) => {
    const enc = encuestas.find((e) => e.id === id)
    if (enc) mapasPorEncuesta[id] = construirMapaSeccion(enc)
  })
  const acumulado = new Map()
  filasGrupo.forEach((f) => {
    const mapa = mapasPorEncuesta[f.encuesta_id] || {}
    Object.entries(f.respuestas || {}).forEach(([k, v]) => {
      if (typeof v === 'number' && mapa[k]) {
        if (!acumulado.has(mapa[k])) acumulado.set(mapa[k], { suma: 0, cantidad: 0 })
        const acc = acumulado.get(mapa[k])
        acc.suma += v
        acc.cantidad += 1
      }
    })
  })
  return Array.from(acumulado.entries())
    .map(([nombre, { suma, cantidad }]) => ({
      nombre, cantidad, unidad: 'respuestas', promedio: cantidad ? suma / cantidad : 0,
    }))
    .sort((a, b) => b.promedio - a.promedio)
}

function BarraRanking({ nombre, cantidad, unidad, promedio, rank }) {
  const col = scaleColor(promedio)
  return (
    <div style={s.barRow}>
      <div style={s.barRowTop}>
        {rank != null && <span style={s.barRank}>#{rank}</span>}
        <span style={s.barName}>{nombre}</span>
        <span style={s.barCount}>{cantidad} {unidad}</span>
        <span style={{ ...s.barValue, color: col.text }}>{score100(promedio)}/100</span>
      </div>
      <div style={s.barTrack}>
        <div style={{ ...s.barFill, width: `${score100(promedio)}%`, background: col.active }} />
      </div>
    </div>
  )
}

export default function Resultados() {
  const [filtro, setFiltro] = useState(`grupo:${RANKING_GROUPS[0].key}`)
  const [filas, setFilas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const grupoSeleccionado = filtro.startsWith('grupo:')
    ? RANKING_GROUPS.find((g) => g.key === filtro.slice(6))
    : null
  const encuestaSeleccionada = !grupoSeleccionado ? encuestas.find((e) => e.id === filtro) : null

  useEffect(() => {
    let cancelado = false
    setLoading(true)
    setError(null)
    const query = grupoSeleccionado
      ? supabase.from('respuestas').select('*').in('encuesta_id', grupoSeleccionado.encuestaIds)
      : supabase.from('respuestas').select('*').eq('encuesta_id', filtro)
    query.order('enviado_en', { ascending: false }).then(({ data, error: sbError }) => {
      if (cancelado) return
      if (sbError) {
        setError('No se pudieron cargar los resultados.')
        setFilas([])
      } else {
        setFilas((data || []).map(normalizarFila))
      }
      setLoading(false)
    })
    return () => { cancelado = true }
  }, [filtro])

  const stats = useMemo(() => {
    const totalRespuestas = filas.length

    const valoresGenerales = []
    filas.forEach((f) => Object.values(f.respuestas || {}).forEach((v) => {
      if (typeof v === 'number') valoresGenerales.push(v)
    }))
    const promedioGeneral = valoresGenerales.length
      ? valoresGenerales.reduce((a, b) => a + b, 0) / valoresGenerales.length
      : null

    if (grupoSeleccionado) {
      const ranking = calcularRankingGrupo(grupoSeleccionado, filas)
      const comentarios = filas
        .flatMap((f) => Object.entries(f.respuestas || {})
          .filter(([k, v]) => typeof v === 'string' && v.trim() && v !== 'No aplica' && !k.endsWith('_interactua') && !CAMPOS_IDENTIFICADORES.includes(k))
          .map(([, v]) => ({
            valor: v.trim(),
            evaluado: grupoSeleccionado.modo === 'campo' ? f.respuestas?.[grupoSeleccionado.campo] : null,
          })))
      return {
        totalRespuestas, promedioGeneral,
        tituloRanking: grupoSeleccionado.titulo,
        ranking, porPregunta: null, comentarios,
      }
    }

    if (!encuestaSeleccionada) return { totalRespuestas: 0, promedioGeneral: null, ranking: null, porPregunta: [], comentarios: [] }

    const preguntasEscala = encuestaSeleccionada.preguntas.filter((p) => p.tipo === 'escala')
    // Comentarios abiertos: los textos opcionales y los de varias líneas aunque sean obligatorios
    // (los textos obligatorios de una línea son datos como obra o supervisor, no comentarios).
    const preguntasAbiertas = encuestaSeleccionada.preguntas.filter((p) => p.tipo === 'texto' && (p.requerida === false || p.multilinea))

    const porPregunta = preguntasEscala.map((p) => {
      const valores = filas.map((f) => f.respuestas?.[p.id]).filter((v) => typeof v === 'number')
      const promedio = valores.length ? valores.reduce((a, b) => a + b, 0) / valores.length : null
      return { id: p.id, texto: p.texto, promedio, cantidad: valores.length }
    })

    let ranking = null
    if (encuestaSeleccionada.campoEvaluado) {
      const mapa = new Map()
      filas.forEach((f) => {
        const crudo = f.respuestas?.[encuestaSeleccionada.campoEvaluado]
        const nombre = (crudo || '').toString().trim() || 'Sin especificar'
        if (!mapa.has(nombre)) mapa.set(nombre, [])
        mapa.get(nombre).push(f)
      })
      ranking = Array.from(mapa.entries())
        .map(([nombre, filasGrupo]) => {
          const valores = []
          filasGrupo.forEach((f) => preguntasEscala.forEach((p) => {
            const v = f.respuestas?.[p.id]
            if (typeof v === 'number') valores.push(v)
          }))
          const promedio = valores.length ? valores.reduce((a, b) => a + b, 0) / valores.length : 0
          return { nombre, cantidad: filasGrupo.length, unidad: 'resp.', promedio }
        })
        .sort((a, b) => b.promedio - a.promedio)
    }

    const comentarios = preguntasAbiertas.map((p) => ({
      id: p.id,
      texto: p.texto,
      respuestas: filas
        .map((f) => ({
          valor: (f.respuestas?.[p.id] || '').toString().trim(),
          evaluado: encuestaSeleccionada.campoEvaluado ? f.respuestas?.[encuestaSeleccionada.campoEvaluado] : null,
        }))
        .filter((r) => r.valor),
    }))

    return {
      totalRespuestas, promedioGeneral,
      tituloRanking: NOMBRE_CAMPO[encuestaSeleccionada.campoEvaluado] || 'evaluados',
      ranking, porPregunta, comentarios,
    }
  }, [filtro, filas, grupoSeleccionado, encuestaSeleccionada])

  const comentariosPlanos = grupoSeleccionado ? stats.comentarios : null
  const comentariosPorPregunta = !grupoSeleccionado ? stats.comentarios : null

  return (
    <div style={s.page}>
      <header style={s.header}>
        <div style={s.headerInner}>
          <Link to="/" style={s.backBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Inicio
          </Link>
          <img src="/logo-oscuro.png" alt="Grupo Friopacking" style={s.logo} />
        </div>
      </header>

      <main style={s.main}>
        <h1 style={s.title}>Resultados y ranking</h1>
        <p style={s.subtitle}>Puntuación sobre 100, según las respuestas recibidas.</p>

        <div style={s.selectorWrap}>
          <label style={s.selectorLabel}>Encuesta</label>
          <select style={s.select} value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            <optgroup label="Rankings consolidados (todos los meses)">
              {RANKING_GROUPS.map((g) => (
                <option key={g.key} value={`grupo:${g.key}`}>{g.titulo}</option>
              ))}
            </optgroup>
            {agruparEncuestasPorMes(encuestas).map(([mes, lista]) => (
              <optgroup key={mes} label={mes}>
                {lista.map((enc) => (
                  <option key={enc.id} value={enc.id}>{enc.titulo}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Las evaluaciones técnicas se califican en la base de datos y tienen su propia vista. */}
        {encuestaSeleccionada?.examen && <ResultadosExamen encuesta={encuestaSeleccionada} s={s} />}

        {!encuestaSeleccionada?.examen && loading && <p style={s.info}>Cargando resultados...</p>}
        {!encuestaSeleccionada?.examen && error && <p style={s.errorMsg}>{error}</p>}

        {!encuestaSeleccionada?.examen && !loading && !error && (
          <>
            <div style={s.statsRow}>
              <div style={s.statCard}>
                <div style={s.statValue}>{stats.totalRespuestas}</div>
                <div style={s.statLabel}>Respuestas recibidas</div>
              </div>
              {stats.promedioGeneral != null && (
                <div style={s.statCard}>
                  <div style={{ ...s.statValue, color: scaleColor(stats.promedioGeneral).text }}>
                    {score100(stats.promedioGeneral)}
                  </div>
                  <div style={s.statLabel}>Promedio general (de 100)</div>
                </div>
              )}
            </div>

            {stats.totalRespuestas === 0 && (
              <div style={s.empty}>Aún no hay respuestas registradas.</div>
            )}

            {stats.ranking && stats.ranking.length > 0 && (
              <section style={s.section}>
                <h2 style={s.sectionTitle}>Ranking — {stats.tituloRanking}</h2>
                <div style={s.barList}>
                  {stats.ranking.map((r, i) => (
                    <BarraRanking key={r.nombre} rank={i + 1} {...r} />
                  ))}
                </div>
              </section>
            )}

            {stats.porPregunta && stats.porPregunta.length > 0 && (
              <section style={s.section}>
                <h2 style={s.sectionTitle}>Promedio por pregunta</h2>
                <div style={s.barList}>
                  {stats.porPregunta.map((p, i) => {
                    if (p.promedio == null) return null
                    const col = scaleColor(p.promedio)
                    return (
                      <div key={p.id} style={s.barRow}>
                        <div style={s.barRowTop}>
                          <span style={s.barQNum}>{i + 1}</span>
                          <span style={s.barQTexto}>{p.texto}</span>
                          <span style={{ ...s.barValue, color: col.text }}>{score100(p.promedio)}/100</span>
                        </div>
                        <div style={s.barTrack}>
                          <div style={{ ...s.barFill, width: `${score100(p.promedio)}%`, background: col.active }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            {comentariosPlanos && comentariosPlanos.length > 0 && (
              <section style={s.section}>
                <h2 style={s.sectionTitle}>Comentarios abiertos</h2>
                <div style={s.comentarioLista}>
                  {comentariosPlanos.map((r, i) => (
                    <div key={i} style={s.comentarioCard}>
                      <p style={s.comentarioTexto}>"{r.valor}"</p>
                      {r.evaluado && <span style={s.comentarioMeta}>{r.evaluado}</span>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {comentariosPorPregunta && comentariosPorPregunta.some((c) => c.respuestas.length > 0) && (
              <section style={s.section}>
                <h2 style={s.sectionTitle}>Comentarios abiertos</h2>
                {comentariosPorPregunta.filter((c) => c.respuestas.length > 0).map((c) => (
                  <div key={c.id} style={s.comentarioBloque}>
                    <div style={s.comentarioPregunta}>{c.texto}</div>
                    <div style={s.comentarioLista}>
                      {c.respuestas.map((r, i) => (
                        <div key={i} style={s.comentarioCard}>
                          <p style={s.comentarioTexto}>"{r.valor}"</p>
                          {r.evaluado && <span style={s.comentarioMeta}>{r.evaluado}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', minHeight: '100dvh', background: 'var(--fp-celeste-tint)' },
  header: {
    background: 'var(--fp-marino)', position: 'sticky', top: 0, zIndex: 100,
    boxShadow: 'var(--shadow-header)',
    paddingTop: 'env(safe-area-inset-top)',
  },
  headerInner: {
    maxWidth: 900, margin: '0 auto', padding: '13px 20px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  backBtn: {
    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.24)',
    color: 'white', cursor: 'pointer', fontSize: 13, fontWeight: 600,
    fontFamily: 'var(--font-body)', padding: '8px 14px', borderRadius: 8,
    display: 'flex', alignItems: 'center', gap: 6, minHeight: 40,
    letterSpacing: '0.01em',
  },
  logo: { height: 34, objectFit: 'contain', maxWidth: 160 },

  main: { maxWidth: 820, margin: '0 auto', padding: '32px 16px 64px' },
  title: { fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 700, color: 'var(--fp-marino)', marginBottom: 6, letterSpacing: '-0.01em' },
  subtitle: { color: 'var(--fp-negro)', fontSize: 14, fontWeight: 400, marginBottom: 24, lineHeight: 1.6 },

  selectorWrap: { marginBottom: 24 },
  selectorLabel: {
    display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--fp-marino)', marginBottom: 8,
  },
  select: {
    width: '100%', border: '1.5px solid var(--fp-marino-tint-25)', borderRadius: 12,
    padding: '13px 14px', fontSize: 15, fontFamily: 'var(--font-body)',
    outline: 'none', color: 'var(--fp-marino)', fontWeight: 500,
    background: 'white', minHeight: 48, cursor: 'pointer',
  },

  info: { color: 'var(--fp-negro)', fontSize: 14, fontWeight: 400 },
  errorMsg: {
    background: 'var(--color-error-bg)', color: 'var(--color-error-text)', border: '1.5px solid var(--color-error-border)',
    borderRadius: 12, padding: '13px 14px', fontSize: 14, fontWeight: 600,
  },
  empty: {
    background: 'white', borderRadius: 14, padding: '20px', textAlign: 'center',
    color: 'var(--fp-negro)', fontSize: 14, fontWeight: 400, border: '1px solid var(--fp-cian-tint-20)',
  },

  statsRow: { display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' },
  statCard: {
    background: 'white', borderRadius: 14, padding: '18px 22px', flex: '1 1 160px',
    boxShadow: 'var(--shadow-card)', border: '1px solid var(--fp-cian-tint-20)',
    borderTop: '3px solid var(--fp-turquesa)',
  },
  statValue: { fontFamily: 'var(--font-heading)', fontSize: 30, fontWeight: 700, color: 'var(--fp-marino)', lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' },
  statLabel: { fontSize: 12, color: 'var(--fp-negro)', fontWeight: 500, marginTop: 4 },

  section: {
    background: 'white', borderRadius: 14, padding: '20px 18px',
    marginBottom: 20, border: '1px solid var(--fp-cian-tint-20)',
    boxShadow: 'var(--shadow-card)',
  },
  sectionTitle: {
    fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700, color: 'var(--fp-marino)',
    marginBottom: 16,
  },

  barList: { display: 'flex', flexDirection: 'column', gap: 14 },
  barRow: {},
  barRowTop: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 },
  barRank: { fontSize: 12, fontWeight: 600, color: 'var(--fp-marino-tint-45)', minWidth: 22, fontVariantNumeric: 'tabular-nums' },
  barName: { fontSize: 14, fontWeight: 600, color: 'var(--fp-marino)', flex: 1 },
  barCount: { fontSize: 11, color: 'var(--fp-negro)', fontWeight: 500, whiteSpace: 'nowrap' },
  barQNum: {
    minWidth: 22, height: 22, background: 'var(--fp-celeste)', color: 'var(--fp-marino)',
    borderRadius: 6, fontSize: 11, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  barQTexto: { fontSize: 13, fontWeight: 400, color: 'var(--fp-marino)', flex: 1, lineHeight: 1.4 },
  barValue: { fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
  barTrack: { height: 8, background: 'var(--fp-celeste)', borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },

  comentarioBloque: { marginBottom: 18 },
  comentarioPregunta: { fontSize: 13, fontWeight: 600, color: 'var(--fp-marino)', marginBottom: 8 },
  comentarioLista: { display: 'flex', flexDirection: 'column', gap: 8 },
  comentarioCard: {
    background: 'var(--fp-celeste-tint)', borderRadius: 8, padding: '10px 12px',
    border: '1px solid var(--fp-cian-tint-20)',
  },
  comentarioTexto: { fontSize: 13, color: 'var(--fp-negro)', fontWeight: 400, lineHeight: 1.55, fontStyle: 'italic' },
  comentarioMeta: { fontSize: 11, color: 'var(--fp-marino)', fontWeight: 600, display: 'block', marginTop: 6 },
}
