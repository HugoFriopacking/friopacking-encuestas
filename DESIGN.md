---
name: Portal de Evaluaciones · Grupo Friopacking
description: Portal interno donde contratistas y personal responden evaluaciones y la gerencia revisa resultados.
colors:
  # Paleta oficial Friopacking
  marino: "#102267"
  electrico: "#007BDF"
  cian: "#00CFE8"
  turquesa: "#39C1AD"
  celeste: "#EAF9FF"
  blanco: "#FFFFFF"
  negro: "#000000"
  # Matices derivados de la paleta (tints/shades)
  marino-profundo: "#0A1748"
  marino-tint-10: "#E7E9F0"
  marino-tint-25: "#C3C8D9"
  marino-tint-45: "#949CBB"
  cian-tint-20: "#CCF5FA"
  celeste-tint: "#F6FAFD"
  borde: "#E6E9F1"
  electrico-oscuro: "#0A6BC2"
  electrico-hover: "#08589F"
  turquesa-tint: "#E7F8F5"
  turquesa-oscuro: "#18786B"
  turquesa-claro: "#8FE3D6"
  turquesa-hover: "#5FD0BF"
  # Modo noche de la encuesta (marino invertido)
  noche-fondo: "#0B1226"
  noche-superficie: "#121B38"
  noche-superficie-2: "#18224A"
  noche-borde: "#243056"
  noche-borde-fuerte: "#34416E"
  noche-texto-secundario: "#B9C1D9"
  noche-desactivado: "#7E88A8"
  noche-btn-desactivado: "#1C2650"
  noche-hero: "#070C1A"
  # Excepciones funcionales: errores y escala de notas (rojo → verde)
  error: "#DC2626"
  error-strong: "#B91C1C"
  error-deep: "#991B1B"
  error-bg: "#FEF2F2"
  error-border: "#FECACA"
  error-soft: "#FCA5A5"
  error-night: "#EF4444"
  warning: "#F59E0B"
  warning-strong: "#B45309"
  score-1: "#B91C1C"
  score-2: "#DC2626"
  score-3: "#C2410C"
  score-4: "#F97316"
  score-5: "#F59E0B"
  score-6: "#EAB308"
  score-7: "#A3C514"
  score-8: "#4CAF26"
  score-9: "#15803D"
  score-10: "#166534"
  score-high-deep: "#14532D"
  score-night-4: "#FB923C"
  score-night-7: "#B4C46A"
  score-night-8: "#7CC5A2"
  score-night-9: "#58C6A8"
  result-orange: "#EA580C"
  result-amber: "#D97706"
  result-yellow: "#CA8A04"
  result-olive: "#92700A"
  result-green: "#22C55E"
  result-green-mid: "#16A34A"
  result-green-soft: "#F0FDF4"
  result-green-border: "#86EFAC"
  result-mint-soft: "#ECFDF5"
  result-mint-border: "#6EE7B7"
  result-mint: "#34D399"
  result-orange-soft: "#FFF7ED"
  result-orange-border: "#FDBA74"
  result-amber-soft: "#FFFBEB"
  result-amber-border: "#FCD34D"
  result-yellow-soft: "#FEFCE8"
  result-yellow-border: "#FDE047"
  result-sand-soft: "#FDF6E3"
  result-sand-border: "#E8D48B"
typography:
  display:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  hero:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  section:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
  subhead:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  body-lg:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
  overline:
    fontFamily: "Noway, Inter, Segoe UI, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
  stat:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.1
  score:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  control: "10px"
  field: "12px"
  card: "14px"
  card-lg: "16px"
  dialog: "20px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.electrico-oscuro}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.field}"
    padding: "16px 32px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.electrico-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.marino-tint-10}"
    textColor: "{colors.marino-tint-45}"
  option:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.marino}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "52px"
  option-selected:
    backgroundColor: "{colors.celeste}"
    textColor: "{colors.marino}"
  input:
    backgroundColor: "{colors.celeste-tint}"
    textColor: "{colors.marino}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "48px"
  card:
    backgroundColor: "{colors.blanco}"
    rounded: "{rounded.card-lg}"
    padding: "20px 18px"
  tag-interno:
    backgroundColor: "{colors.celeste}"
    textColor: "{colors.marino}"
    rounded: "{rounded.pill}"
  tag-externo:
    backgroundColor: "{colors.turquesa-tint}"
    textColor: "{colors.turquesa-oscuro}"
    rounded: "{rounded.pill}"
---

# Design System: Portal de Evaluaciones · Grupo Friopacking

## Overview

**Creative North Star: "La planilla de obra bien llevada"**

Es una herramienta de trabajo, no una vitrina. La gente la abre desde el celular en obra o en la oficina, responde una evaluación y se va. Sigue la identidad visual oficial de Friopacking: blanco y celeste como base, azul marino para títulos y texto, azul eléctrico para lo interactivo, cian para líneas y turquesa como sello de marca. Las fotos de obra en las encuestas de campo dan contexto real sin competir con las preguntas.

La encuesta tiene modo día y modo noche (sigue la preferencia del sistema). El modo noche es la versión invertida de la marca en un azul noche apagado (sombras de marino con menos saturación): texto blanco, acentos turquesa y cian. Inicio y Resultados son solo de día.

**Key Characteristics:**
- Marino para títulos y texto; eléctrico oscuro para botones; eléctrico para selección, progreso, foco y enlaces.
- Tarjetas blancas con borde gris azulado muy suave y sombra leve sobre un fondo celeste muy claro.
- Texto secundario en negro, como pide la guía (no gris).
- Escala de notas del 1 al 10 en rojo → verde: excepción funcional a la paleta.

## Colors

Paleta oficial de Friopacking más matices derivados de ella; solo dos excepciones funcionales: errores y la escala de notas.

### Primary
- **Azul marino** (marino): títulos, texto principal y bandas de cabecera (Inicio, Resultados, PIN).
- **Marino profundo** (marino-profundo): fondo de la pantalla final.

### Secondary
- **Azul eléctrico** (electrico): selección, barra de progreso, foco, enlaces y asterisco de obligatoria. Sobre blanco no se usa para texto corrido.
- **Eléctrico oscuro** (electrico-oscuro, hover electrico-hover): botones principales; más liviano que el marino y con texto blanco a 5.4:1.
- **Cian** (cian): líneas de acento puntuales. Los bordes de tarjetas y separadores usan el tint suave de marino (borde), porque el cian como borde general resultó demasiado fuerte.

### Tertiary
- **Turquesa** (turquesa): sello de marca: punto de "disponibles", barra de las cifras de Resultados, etiqueta de Contratistas, botón principal en modo noche. Nunca texto sobre fondo claro; para eso existe turquesa-oscuro.

### Neutral
- **Blanco** y **celeste** (celeste, celeste-tint): fondos de página, tarjetas y bloques de apoyo.
- **Negro** (negro): texto secundario (descripciones, conteos, ayudas).
- **Tints de marino** (marino-tint-10/25/45): bordes de controles, botón desactivado y rangos de ranking.

### Named Rules
**La regla del blanco que manda.** Mucho blanco y celeste, un tercio de marino y acentos (eléctrico, cian, turquesa) en dosis pequeñas.

**La regla del turquesa mudo.** Cian y turquesa no se usan como texto sobre fondo claro (contraste 1.9:1 y 2.2:1); solo en líneas, rellenos o sobre marino.

**La regla de la nota legible.** Cada color de la escala de notas lleva su color de texto definido para cumplir 4.5:1.

## Typography

**Display Font:** Inter (con Segoe UI, Arial)
**Body Font:** Noway (con Inter, Segoe UI, Arial)

**Character:** Inter Bold para títulos y cifras; Noway para el texto (fuente comercial: en equipos sin Noway se muestra Inter, que se carga de Google Fonts).

### Hierarchy
- **Display / Hero** (700, 32–34px): título de la portada.
- **Headline** (700, 24px): título de la encuesta, de Resultados y de la pantalla final.
- **Section / Title / Subhead** (700, 18–22px): títulos de sección y de tarjeta.
- **Score** (700, 44px) y **Stat** (700, 30px): puntaje de la pantalla final y cifras de Resultados.
- **Body** (400–500, 14–16px): preguntas, opciones, descripciones.
- **Label / Caption** (500–600, 12–13px): etiquetas de campos, conteos, leyendas.
- **Overline** (700, 11px, mayúsculas con 0.06em): etiquetas tipo píldora.

## Layout

Una columna centrada. La encuesta llega a 736px en escritorio y usa todo el ancho en el celular con márgenes de 16px. Preguntas en tarjetas apiladas con 12–20px entre ellas; las encuestas largas se dividen en páginas por sección o nivel. Resultados se limita a 820px. La escala 1–10 se muestra en dos filas de 5 en el celular y en una fila de 10 desde 640px.

## Elevation & Depth

Casi plano. Las tarjetas se separan del fondo con un borde gris azulado suave y una sombra muy leve teñida de marino; las sombras más marcadas quedan para el encabezado fijo, los elementos elevados y los diálogos.

### Shadow Vocabulary
- **Tarjeta** (`0 2px 10px rgba(16, 34, 103, 0.06)`): tarjetas de preguntas y de Resultados.
- **Encabezado** (`0 2px 16px rgba(10, 23, 72, 0.14)`): barras superiores fijas.
- **Elevado** (`0 3px 10px rgba(16, 34, 103, 0.18)`): botón del PIN, ícono de la pantalla final.
- **Hover** (`0 10px 24px rgba(16, 34, 103, 0.12)`): tarjetas de la portada al pasar el mouse.
- **Diálogo** (`0 24px 80px rgba(10, 23, 72, 0.3)`): tarjeta del PIN y de la pantalla final.

## Shapes

Esquinas redondeadas y amables: controles y campos a 12px, tarjetas a 14–16px, diálogos a 20px y etiquetas en píldora (999px). Bordes de 1–1.5px. Sin franjas de color a un costado de las tarjetas.

## Components

### Buttons
- **Shape:** redondeado (12px), alto mínimo de 52px.
- **Primary:** eléctrico oscuro con texto blanco; hover más oscuro. En modo noche, turquesa con texto marino.
- **Disabled:** tint de marino con texto marino claro.

### Chips
- **Style:** píldoras: «Personal interno» en celeste con texto marino; «Contratistas» en turquesa suave con texto turquesa oscuro.

### Cards / Containers
- **Corner Style:** 14–16px.
- **Background:** blanco sobre fondo celeste muy claro.
- **Border:** 1px gris azulado suave (borde).
- **Internal Padding:** 18–20px.

### Inputs / Fields
- **Style:** fondo celeste muy claro, borde de 1.5px en tint de marino, 12px de radio, 48px de alto.
- **Focus:** borde azul eléctrico (turquesa en noche).
- **Error:** fondo rojo muy suave con borde rojo claro y texto rojo oscuro.

### Escala de notas 1–10
Botones de 48px de alto; al marcarse toman el color de su nota (rojo → verde en día, rojo → turquesa en noche) con su texto de contraste. Una escala de otro rango (1–5) se lleva a 1–10 para el color.

### Opciones y alternativas
Filas de 52px con radio de 12px; la elegida toma fondo celeste y borde azul eléctrico. En los exámenes, cada alternativa lleva su letra en negrita.

## Do's and Don'ts

### Do:
- **Do** usar las variables `--fp-*` y `--color-*` de `src/index.css`; así funciona el modo noche.
- **Do** escribir títulos y texto en marino y el texto secundario en negro.
- **Do** usar eléctrico solo para lo interactivo y turquesa como sello, en dosis pequeñas.
- **Do** usar los logos `logo-claro.png` sobre fondos claros y `logo-oscuro.png` sobre marino, sin deformarlos.

### Don't:
- **Don't** escribir en cian o turquesa sobre fondo claro.
- **Don't** agregar colores fuera de la paleta, salvo las excepciones funcionales (errores y escala de notas).
- **Don't** poner franjas de color a un costado de tarjetas ni sombras pesadas.
