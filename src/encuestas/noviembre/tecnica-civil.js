// Evaluación Técnica | Obras Civiles, Sanitarias y Estructuras Metálicas. Diagnóstico técnico (20 preguntas de alternativas, niveles básico, intermedio y avanzado).
// La clave de respuestas NO está aquí: vive en la tabla examen_claves de Supabase (sin acceso público)
// y la calificación la hacen las funciones calificar_respuesta / resultados_examen.
// Contenido tomado de Evaluacion_Tecnica_Especialidades_Friopacking.html (Ingeniería).
const encuesta = {
  id: 'tecnica-civil',
  titulo: "Evaluación Técnica | Obras Civiles, Sanitarias y Estructuras Metálicas",
  descripcion: "Evaluación técnica del área de Ingeniería. Seleccione una sola alternativa por pregunta. Las preguntas se basan en criterios aplicados en proyectos de Friopacking (Packing de Fruta Virú – FPK-AGB, losas con fibra de acero, memorias sanitarias IS-1100/IS-1103, naves metálicas). Al enviar verá su puntaje.",
  respondedor: 'interno',
  examen: true,
  fotoObra: true,
  activa: true,
  duracion: '45–60 min',
  mes: 'Noviembre',
  publicada: '2026-11-30T18:01',  // fecha en que se subió al portal (orden en la portada)
  preguntas: [
    { id: 'nombre', tipo: 'texto', texto: 'Apellidos y nombres', requerida: true },
    { id: 'cargo', tipo: 'texto', texto: 'Cargo / Área', requerida: true },

    { id: 's1', tipo: 'seccion', texto: "Nivel básico · Preguntas 1–7", icono: 'ingenieria' },
    {
      id: 'p1', tipo: 'alternativa', nivel: "Básico", area: "Civil", requerida: true,
      texto: "Según la NTE E.060, ¿cuál es el recubrimiento mínimo del refuerzo en concreto vaciado contra el suelo y permanentemente expuesto a él (zapatas)?",
      opciones: [
        "20 mm",
        "40 mm",
        "50 mm",
        "70 mm",
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: "Básico", area: "Sanitarias", requerida: true,
      texto: "¿Qué material se utiliza comúnmente en las instalaciones de evacuación de aguas pluviales de una edificación?",
      opciones: [
        "Tubería de cobre tipo L.",
        "Tubería de fierro galvanizado roscada.",
        "Tubería PVC para desagüe (PVC-SAP).",
        "Tubería de acero estructural.",
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: "Básico", area: "Civil", requerida: true,
      texto: "¿Cuál es el objetivo principal de establecer una profundidad adecuada para las cimentaciones de una edificación?",
      opciones: [
        "Reducir la cantidad de concreto y de acero que se utiliza en las zapatas de la cimentación.",
        "Garantizar la estabilidad de la estructura y una adecuada transmisión de cargas al terreno.",
        "Disminuir el tiempo de ejecución de la obra, porque se excava menos y se vacía antes el concreto.",
        "Evitar el uso de acero de refuerzo, ya que el terreno profundo soporta por sí solo las cargas.",
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: "Básico", area: "Civil", requerida: true,
      texto: "En muros y losas, la junta que separa completamente la sección (con corte del acero), obligatoria en cambios de altura o profundidad, se denomina:",
      opciones: [
        "Junta de contracción (JC)",
        "Junta de construcción (CJ)",
        "Junta de dilatación (JD)",
        "Junta de aislamiento de equipos",
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: "Básico", area: "Sanitarias", requerida: true,
      texto: "¿Qué norma del RNE regula el diseño de las instalaciones sanitarias interiores (agua y desagüe) de una edificación?",
      opciones: [
        "NTE E.060",
        "Norma OS.070",
        "Norma IS.010",
        "NTE E.090",
      ],
    },
    {
      id: 'p6', tipo: 'alternativa', nivel: "Básico", area: "Estructuras metálicas", requerida: true,
      texto: "¿Cuál es el esfuerzo de fluencia mínimo (Fy) del acero ASTM A572 Gr. 50 usado en perfiles de naves industriales?",
      opciones: [
        "250 MPa",
        "290 MPa",
        "345 MPa",
        "414 MPa",
      ],
    },
    {
      id: 'p7', tipo: 'alternativa', nivel: "Básico", area: "Estructuras metálicas", requerida: true,
      texto: "¿Cuál es la especificación ASTM propia de las barras de anclaje (anchor rods) de placas base de columnas?",
      opciones: [
        "ASTM F1554",
        "ASTM A325",
        "ASTM A490",
        "ASTM A500",
      ],
    },

    { id: 's2', tipo: 'seccion', texto: "Nivel intermedio · Preguntas 8–14", icono: 'ingenieria' },
    {
      id: 'p8', tipo: 'alternativa', nivel: "Intermedio", area: "Estructuras metálicas", requerida: true,
      texto: "Virú (La Libertad) se ubica en zona sísmica 4. ¿Qué factor de zona Z corresponde según la NTE E.030?",
      opciones: [
        "0,45",
        "0,35",
        "0,25",
        "0,10",
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: "Intermedio", area: "Civil", requerida: true,
      texto: "¿Cuál es la cuantía mínima de refuerzo por retracción y temperatura en losas con barras corrugadas fy = 4 200 kg/cm² (aplicada, p. ej., en la tapa del pozo percolador)?",
      opciones: [
        "0,0012",
        "0,0015",
        "0,0018",
        "0,0020",
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: "Intermedio", area: "Civil", requerida: true,
      texto: "Para verificar presiones en el suelo bajo combinaciones con sismo o viento, ¿en qué factor puede incrementarse la capacidad admisible según la NTE E.060?",
      opciones: [
        "1,33",
        "1,30",
        "1,25",
        "1,50",
      ],
    },
    {
      id: 'p11', tipo: 'alternativa', nivel: "Intermedio", area: "Sanitarias", requerida: true,
      texto: "Según la Norma IS.020, en un pozo de absorción (pozo percolador), el área efectiva de infiltración se calcula con:",
      opciones: [
        "Solo el área del fondo del pozo de absorción",
        "El área del fondo más la superficie lateral",
        "El volumen almacenado dividido entre la altura útil",
        "Solo la superficie lateral, sin considerar el fondo",
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: "Intermedio", area: "Sanitarias", requerida: true,
      texto: "En el test de percolación (IS.020), un terreno con tiempo de descenso de 1 cm en 3 minutos se clasifica como:",
      opciones: [
        "Rápido",
        "Medio",
        "Lento",
        "No apto para infiltración",
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: "Intermedio", area: "Civil", requerida: true,
      texto: "En losas industriales sobre terreno reforzadas con fibra de acero (tipo Dramix, como en Virú y CIP Bernales), ¿qué parámetro debe especificarse para garantizar el desempeño de la fibra?",
      opciones: [
        "Una dosificación fija de 25 kg/m³, sin ensayos de desempeño",
        "La resistencia residual a flexión (fR,j) según EN 14651",
        "El asentamiento (slump) del concreto fresco según ASTM C143",
        "La longitud de la fibra, sin exigir ensayos de flexión",
      ],
    },
    {
      id: 'p14', tipo: 'alternativa', nivel: "Intermedio", area: "Estructuras metálicas", requerida: true,
      texto: "¿Cuál es el coeficiente básico de reducción sísmica R₀ para pórticos ordinarios resistentes a momento de acero (OMF) según la NTE E.030?",
      opciones: [
        "8",
        "6",
        "5",
        "4",
      ],
    },

    { id: 's3', tipo: 'seccion', texto: "Nivel avanzado · Preguntas 15–20", icono: 'ingenieria' },
    {
      id: 'p15', tipo: 'alternativa', nivel: "Avanzado", area: "Civil", requerida: true,
      texto: "En una zapata con excentricidad e > L/6 (caso de la zapata Z-07 de Virú), la presión máxima de contacto con distribución triangular es:",
      opciones: [
        "qmax = P/(B·L) · (1 + 6e/L)",
        "qmax = P/(B·L)",
        "qmax = 2P / [3B·(L/2 − e)]",
        "qmax = 4P / [3B·(L − 2e)]",
      ],
    },
    {
      id: 'p16', tipo: 'alternativa', nivel: "Avanzado", area: "Estructuras metálicas", requerida: true,
      texto: "En la nave del Módulo A3 de Virú (OMF en X con Ω₀ = 3 y OCBF en Y con Ω₀ = 2), las combinaciones con sobrerresistencia (COM-Ω) deben aplicarse:",
      opciones: [
        "A todos los elementos y conexiones del modelo, de forma global",
        "Solo a los elementos que exige AISC 341-16 (columnas, bases)",
        "Solo a las cimentaciones y a los pernos de anclaje de la nave",
        "A ningún elemento: en sistemas OMF y OCBF se diseña solo con R₀",
      ],
    },
    {
      id: 'p17', tipo: 'alternativa', nivel: "Avanzado", area: "Estructuras metálicas", requerida: true,
      texto: "Para anclajes preinstalados (cast-in) clasificados como \"no torqueados\" (ajuste snug tight en obra), ¿cuál es el espaciamiento mínimo entre anclajes según ACI 318-19?",
      opciones: [
        "4·da",
        "6·da",
        "3·da",
        "10·da",
      ],
    },
    {
      id: 'p18', tipo: 'alternativa', nivel: "Avanzado", area: "Sanitarias", requerida: true,
      texto: "Por el método racional, Q = C·I·A / 3 600 (Q en L/s, I en mm/h, A en m²). Para un techo de A = 1 000 m², C = 1,00 e I = 23,3 mm/h (intensidad de diseño de Virú), el caudal es aproximadamente:",
      opciones: [
        "23,3 L/s",
        "64,7 L/s",
        "0,65 L/s",
        "6,5 L/s",
      ],
    },
    {
      id: 'p19', tipo: 'alternativa', nivel: "Avanzado", area: "Sanitarias", requerida: true,
      texto: "Con la correlación de Hazen k = C·D10² (C = 100, D10 en cm → k en cm/s), para D10 = 0,148 mm y FS = 2,0, la permeabilidad de diseño es:",
      opciones: [
        "2,19 × 10⁻⁴ m/s",
        "2,19 × 10⁻² m/s",
        "1,10 × 10⁻⁴ m/s",
        "1,48 × 10⁻³ m/s",
      ],
    },
    {
      id: 'p20', tipo: 'alternativa', nivel: "Avanzado", area: "Estructuras metálicas", requerida: true,
      texto: "Para verificar la deriva de una nave de acero regular según la NTE E.030, el desplazamiento elástico del análisis se multiplica por ___ y la deriva límite (Δi/hei) es ___:",
      opciones: [
        "R ; 0,007",
        "0,75·R ; 0,010",
        "0,85·R ; 0,007",
        "1,00 ; 0,010",
      ],
    },
  ],
}

export default encuesta
