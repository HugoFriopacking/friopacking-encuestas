import { scaleColor } from './escalaColor.js'

// Escala de calificación de las evaluaciones técnicas (la misma del HTML original de Ingeniería):
// 90–100 sobresaliente · 75–89 competente · 60–74 en desarrollo · 0–59 requiere reforzamiento.
export function calificacionExamen(correctas, total) {
  const puntaje = total ? Math.round((correctas / total) * 100) : 0
  const nivel = puntaje >= 90 ? 'Sobresaliente'
    : puntaje >= 75 ? 'Competente'
    : puntaje >= 60 ? 'En desarrollo'
    : 'Requiere reforzamiento'
  return { puntaje, nivel, color: scaleColor(puntaje / 10).text }
}
