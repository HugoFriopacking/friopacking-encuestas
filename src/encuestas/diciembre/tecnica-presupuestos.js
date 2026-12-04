// Evaluación Técnica | Presupuestos. 19 preguntas de alternativas, solo de nivel básico e intermedio,
// tomadas de las evaluaciones técnicas de Refrigeración, Civil y Eléctrica (el comentario de cada pregunta
// indica su origen). La clave NO está aquí: vive en examen_claves de Supabase (copiada de las de origen).
const encuesta = {
  id: 'tecnica-presupuestos',
  titulo: 'Evaluación Técnica | Presupuestos',
  descripcion: 'Evaluación técnica para el área de Presupuestos: preguntas de nivel básico e intermedio de Refrigeración, Obras Civiles y Eléctrica. Seleccione una sola alternativa por pregunta. Al enviar verá su puntaje.',
  respondedor: 'interno',
  examen: true,
  fotoObra: true,
  activa: true,
  duracion: '30–45 min',
  mes: 'Diciembre',
  publicada: '2026-12-04T12:00',  // fecha en que se subió al portal (orden en la portada)
  preguntas: [
    { id: 'nombre', tipo: 'texto', texto: 'Apellidos y nombres', requerida: true },
    { id: 'cargo', tipo: 'texto', texto: 'Cargo / Área', requerida: true },

    { id: 's1', tipo: 'seccion', texto: "Refrigeración industrial · niveles básico e intermedio", icono: 'ingenieria' },
    {
      id: 'p1', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p1
      texto: "¿Cuáles son los cuatro componentes principales de un sistema de refrigeración por compresión de vapor y qué función cumple cada uno?",
      opciones: [
        "Compresor: eleva la presión y temperatura del vapor. Condensador: subenfría el vapor sin cambiar su fase. Expansión: eleva la presión del líquido antes del evaporador. Evaporador: rechaza hacia el exterior el calor absorbido en el recinto.",
        "Compresor: eleva la presión y temperatura del vapor. Condensador: rechaza el calor al exterior y condensa el refrigerante. Expansión: reduce presión y temperatura. Evaporador: absorbe el calor del recinto y evapora el refrigerante.",
        "Compresor: reduce la presión del vapor de descarga. Condensador: absorbe el calor del recinto refrigerado. Expansión: condensa el refrigerante a alta presión. Evaporador: evapora el aceite arrastrado por el refrigerante desde el compresor.",
        "Bomba de refrigerante: impulsa el líquido a alta presión. Condensador: evapora el refrigerante a baja presión. Válvula de retención: regula el sobrecalentamiento. Evaporador: condensa el gas de descarga dentro de la cámara.",
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p6
      texto: "¿Cuál es la diferencia entre una cámara de conservación y una cámara de congelación respecto de su operación y diseño?",
      opciones: [
        "La de conservación opera sobre 0 °C y requiere mayor paso de aletas por la escarcha; la de congelación opera entre −18 y −40 °C y prioriza una humedad relativa alta para evitar la deshidratación, con el mismo aislamiento que la de conservación.",
        "Ambas usan el mismo espesor de aislamiento y el mismo modelo de evaporador; solo cambian el setpoint y la capacidad del compresor, porque la barrera de vapor solo es necesaria en las cámaras que almacenan productos frescos.",
        "La de conservación opera sobre 0 °C y prioriza la humedad relativa para evitar mermas del producto fresco; la de congelación opera entre −18 y −40 °C y exige más aislamiento, barrera de vapor robusta y mayor paso de aletas por la escarcha.",
        "La de congelación opera entre 0 y 5 °C con humedad controlada y la de conservación entre −18 y −40 °C con deshielo por aire natural; la diferencia de diseño está únicamente en el tipo de puertas y cortinas de aire.",
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p7
      texto: "¿Cuál es la diferencia operativa principal y la ventaja técnica de una válvula de expansión electrónica (EEV) frente a una válvula de expansión termostática (TEV) convencional en sistemas de refrigeración industrial?",
      opciones: [
        "La TEV usa un motor paso a paso gobernado por un controlador con sensores de presión y temperatura, y logra un control preciso del sobrecalentamiento incluso a carga parcial; la EEV es mecánica (bulbo y diafragma) y responde con más histéresis.",
        "La EEV regula la presión de condensación y la TEV el sobrecalentamiento; por eso la EEV se instala en la línea de descarga y la TEV a la entrada del evaporador, y en sistemas industriales suelen trabajar juntas en el mismo circuito.",
        "Ambas regulan el sobrecalentamiento con el mismo principio de bulbo y diafragma; la EEV solo incorpora una solenoide de cierre, por lo que su ventaja principal es evitar la migración de refrigerante durante las paradas.",
        "La EEV usa un motor paso a paso gobernado por un controlador con sensores de presión y temperatura, y logra un control preciso del sobrecalentamiento incluso a carga parcial; la TEV es mecánica (bulbo y diafragma) y responde con más histéresis.",
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p8
      texto: "¿Qué componentes de la carga térmica consideraría para dimensionar una cámara frigorífica (producto, infiltraciones, transmisión, personas y equipos)?",
      opciones: [
        "Transmisión por paredes, techo y piso; carga del producto (sensible, latente de congelación y respiración si aplica); personas y equipos internos. La infiltración por apertura de puertas se desprecia porque las cortinas de aire la eliminan por completo.",
        "Transmisión por paredes, techo y piso; carga del producto (sensible, latente de congelación y respiración si aplica); infiltración por puertas; personas; y equipos internos (ventiladores, iluminación, montacargas), más un factor de seguridad.",
        "Solo la transmisión por la envolvente y la carga del producto; las personas, los equipos y las infiltraciones se cubren con el factor de seguridad, porque en conjunto representan menos del 2 % de la carga total de cualquier cámara.",
        "El volumen interior de la cámara multiplicado por un ratio de kW/m³ según la temperatura de régimen, más la potencia de los equipos existentes; el detalle por componentes solo se justifica en cámaras de congelación.",
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p10
      texto: "¿Cómo seleccionaría un evaporador y qué criterios utilizaría para definir el diferencial de temperatura, el caudal de aire y el deshielo?",
      opciones: [
        "Según la capacidad de diseño, el producto y la humedad requerida: ΔT de 5 a 8 K (menor en frescos para conservar la humedad); caudal de aire por recirculaciones por hora y alcance del dardo; y deshielo (eléctrico, gas caliente o agua) según el régimen.",
        "Según la capacidad de diseño, el producto y la humedad requerida: ΔT de 12 a 15 K en frescos para deshumidificar; caudal de aire mínimo para no resecar el producto; y deshielo por aire natural en todas las cámaras que operan bajo 0 °C, sin importar el producto.",
        "Según el área de paneles de la cámara: ΔT fijo de 10 K para cualquier producto; caudal de aire igual a una renovación del volumen de la cámara por hora; y deshielo eléctrico temporizado sin sensor de fin de deshielo en todos los casos.",
        "Según la potencia del compresor existente: ΔT definido por la presión de condensación; caudal de aire según el diámetro de la línea de succión; y deshielo por inversión del flujo de aceite tanto en regímenes positivos como negativos.",
      ],
    },
    {
      id: 'p6', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,  // tecnica-refrigeracion p12
      texto: "¿Qué condiciones se deben analizar para seleccionar el compresor y verificar su capacidad en las condiciones reales de evaporación y condensación?",
      opciones: [
        "Capacidad y potencia en las condiciones nominales del catálogo (EN 12900), sin corregir por las temperaturas reales de evaporación y condensación, porque esa diferencia ya queda cubierta con el factor de seguridad de la carga térmica.",
        "Capacidad y potencia a las temperaturas reales de evaporación y condensación con el software del fabricante, verificando envolvente de operación, sobrecalentamiento, subenfriamiento, relación de compresión, temperatura de descarga y rango del VFD.",
        "La potencia eléctrica de placa y el desplazamiento volumétrico, asumiendo que la capacidad frigorífica se mantiene constante para cualquier temperatura de evaporación mientras la relación de compresión sea menor a 10.",
        "El caudal másico calculado con el diagrama presión-entalpía y el área del condensador; la envolvente de operación del fabricante solo se revisa en compresores de tornillo, no en los semiherméticos de pistón.",
      ],
    },

    { id: 's2', tipo: 'seccion', texto: "Obras civiles, sanitarias y estructuras metálicas · niveles básico e intermedio", icono: 'ingenieria' },
    {
      id: 'p7', tipo: 'alternativa', nivel: "Básico", area: "Obras civiles", requerida: true,  // tecnica-civil p1
      texto: "Según la NTE E.060, ¿cuál es el recubrimiento mínimo del refuerzo en concreto vaciado contra el suelo y permanentemente expuesto a él (zapatas)?",
      opciones: [
        "20 mm",
        "40 mm",
        "50 mm",
        "70 mm",
      ],
    },
    {
      id: 'p8', tipo: 'alternativa', nivel: "Básico", area: "Obras civiles", requerida: true,  // tecnica-civil p2
      texto: "¿Qué material se utiliza comúnmente en las instalaciones de evacuación de aguas pluviales de una edificación?",
      opciones: [
        "Tubería de cobre tipo L.",
        "Tubería de fierro galvanizado roscada.",
        "Tubería PVC para desagüe (PVC-SAP).",
        "Tubería de acero estructural.",
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: "Básico", area: "Obras civiles", requerida: true,  // tecnica-civil p4
      texto: "En muros y losas, la junta que separa completamente la sección (con corte del acero), obligatoria en cambios de altura o profundidad, se denomina:",
      opciones: [
        "Junta de contracción (JC)",
        "Junta de construcción (CJ)",
        "Junta de dilatación (JD)",
        "Junta de aislamiento de equipos",
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: "Básico", area: "Obras civiles", requerida: true,  // tecnica-civil p6
      texto: "¿Cuál es el esfuerzo de fluencia mínimo (Fy) del acero ASTM A572 Gr. 50 usado en perfiles de naves industriales?",
      opciones: [
        "250 MPa",
        "290 MPa",
        "345 MPa",
        "414 MPa",
      ],
    },
    {
      id: 'p11', tipo: 'alternativa', nivel: "Básico", area: "Obras civiles", requerida: true,  // tecnica-civil p7
      texto: "¿Cuál es la especificación ASTM propia de las barras de anclaje (anchor rods) de placas base de columnas?",
      opciones: [
        "ASTM F1554",
        "ASTM A325",
        "ASTM A490",
        "ASTM A500",
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: "Intermedio", area: "Obras civiles", requerida: true,  // tecnica-civil p9
      texto: "¿Cuál es la cuantía mínima de refuerzo por retracción y temperatura en losas con barras corrugadas fy = 4 200 kg/cm² (aplicada, p. ej., en la tapa del pozo percolador)?",
      opciones: [
        "0,0012",
        "0,0015",
        "0,0018",
        "0,0020",
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: "Intermedio", area: "Obras civiles", requerida: true,  // tecnica-civil p13
      texto: "En losas industriales sobre terreno reforzadas con fibra de acero (tipo Dramix, como en Virú y CIP Bernales), ¿qué parámetro debe especificarse para garantizar el desempeño de la fibra?",
      opciones: [
        "Una dosificación fija de 25 kg/m³, sin ensayos de desempeño",
        "La resistencia residual a flexión (fR,j) según EN 14651",
        "El asentamiento (slump) del concreto fresco según ASTM C143",
        "La longitud de la fibra, sin exigir ensayos de flexión",
      ],
    },

    { id: 's3', tipo: 'seccion', texto: "Ingeniería eléctrica en plantas de refrigeración · niveles básico e intermedio", icono: 'ingenieria' },
    {
      id: 'p14', tipo: 'alternativa', nivel: "Básico", area: "Eléctrica", requerida: true,  // tecnica-electrica p3
      texto: "Según IEC 60947-4-1, ¿qué categoría de empleo corresponde al contactor que maniobra las resistencias de deshielo?",
      opciones: [
        "AC-3, porque las resistencias tienen una corriente de conexión hasta 8 veces su nominal, igual que un motor de jaula de ardilla.",
        "AC-1, porque son cargas resistivas (cos φ ≈ 1) sin corriente de arranque significativa; el contactor se elige por su corriente térmica AC-1.",
        "AC-4, porque las resistencias se conectan y desconectan muchas veces por hora durante cada ciclo de deshielo programado.",
        "AC-15, porque el circuito de resistencias se considera un circuito de mando alimentado desde el transformador del tablero.",
      ],
    },
    {
      id: 'p15', tipo: 'alternativa', nivel: "Básico", area: "Eléctrica", requerida: true,  // tecnica-electrica p4
      texto: "¿Con qué criterio se selecciona el contactor de un compresor semihermético de freón con arranques frecuentes, y por qué un contactor subdimensionado termina con los contactos soldados?",
      opciones: [
        "AC-1 por la corriente RLA; los contactos se sueldan porque la corriente de operación del compresor es mayor que la de una resistencia equivalente.",
        "AC-4 por la corriente LRA; los contactos se sueldan porque el compresor siempre trabaja en régimen de frenado por contracorriente.",
        "AC-3 por la RLA dividida entre 1,25; los contactos se sueldan porque el relé térmico no actúa a tiempo durante la operación normal.",
        "AC-3 según la MCC: al cerrar sobre la LRA (5 a 8 × In), el rebote genera arcos que sueldan contactos de calibre insuficiente.",
      ],
    },
    {
      id: 'p16', tipo: 'alternativa', nivel: "Básico", area: "Eléctrica", requerida: true,  // tecnica-electrica p5
      texto: "Dos motores de ventilador de evaporador, cada uno trifásico de 1 kW, 440 VAC, cos φ = 0,82 y η = 85 %. ¿Cuál es la corriente nominal de cada motor y la del conjunto?",
      opciones: [
        "1,31 A por motor; 2,62 A el conjunto.",
        "1,88 A por motor; 3,77 A el conjunto.",
        "3,26 A por motor; 6,52 A el conjunto.",
        "2,27 A por motor; 4,54 A el conjunto.",
      ],
    },
    {
      id: 'p17', tipo: 'alternativa', nivel: "Intermedio", area: "Eléctrica", requerida: true,  // tecnica-electrica p9
      texto: "Un evaporador tiene 9 resistencias monofásicas de 220 VAC / 1 500 W y se alimentará desde una red de 440 VAC 3F + PE. Ninguna resistencia debe superar su tensión nominal y la carga debe quedar balanceada. ¿Qué afirmación es correcta?",
      opciones: [
        "Triángulo con 3 en serie por rama: cada una queda a ≈147 V (bajo su nominal de 220 V), la carga queda balanceada y el banco entrega ≈6 kW en vez de 13,5 kW.",
        "Estrella con 3 resistencias en paralelo por fase: como 440/√3 = 220 V, cada resistencia trabaja a su tensión nominal con balance perfecto y el banco entrega 13,5 kW.",
        "Triángulo con 3 resistencias en paralelo por rama: cada una recibe 440 V y entrega su potencia nominal de 1 500 W, con balance perfecto entre las tres fases.",
        "Estrella con 3 resistencias en serie por fase: la tensión de fase se reparte entre las tres y cada resistencia queda exactamente a 220 V con balance perfecto.",
      ],
    },
    {
      id: 'p18', tipo: 'alternativa', nivel: "Intermedio", area: "Eléctrica", requerida: true,  // tecnica-electrica p11
      texto: "Unidad condensadora con deshielo eléctrico: compresor 28 A; ventiladores de condensador 2 × 2,5 A; ventiladores de evaporador 3 × 1,8 A; resistencias de deshielo 24 A. ¿Cuál es la corriente máxima simultánea y el factor de simultaneidad?",
      opciones: [
        "62,4 A y FS = 1,00: todas las cargas pueden coincidir, así que el alimentador se dimensiona con la suma completa.",
        "38,4 A y FS ≈ 0,62: en deshielo paran compresor y ventiladores, así que las resistencias (24 A) no coinciden con la refrigeración.",
        "52,4 A y FS ≈ 0,84: durante el deshielo siguen operando el compresor y las resistencias, y solo se apagan los ventiladores del evaporador.",
        "24,0 A y FS ≈ 0,38: la mayor carga de la instalación son las resistencias, y por eso definen la corriente del alimentador principal.",
      ],
    },
    {
      id: 'p19', tipo: 'alternativa', nivel: "Intermedio", area: "Eléctrica", requerida: true,  // tecnica-electrica p13
      texto: "Se deben proteger los dos ventiladores de 1 kW (1,88 A c/u, 440 VAC) que comparten un mismo contactor. ¿Cuál es la selección correcta con relés térmicos Siemens SIRIUS 3RU21?",
      opciones: [
        "Dos relés 3RU2116-1BB0 (1,4–2,0 A), uno por motor, ajustados a ≈1,9 A: un relé ajustado al total no detecta el bloqueo de un solo motor.",
        "Un relé 3RU2116-1EB0 (2,8–4,0 A) ajustado a 3,8 A para ambos motores, porque al compartir el mismo contactor la norma acepta proteger el grupo en conjunto.",
        "Un relé 3RU2116-1FB0 (3,5–5,0 A) ajustado a 4,7 A, porque el relé térmico siempre debe ajustarse al 125 % de la corriente total para evitar disparos en el arranque.",
        "Dos relés 3RU2116-1EB0 (2,8–4,0 A), uno por motor, ajustados a 3,8 A, porque cada relé debe ajustarse a la corriente total del contactor que comparten.",
      ],
    },
  ],
}

export default encuesta
