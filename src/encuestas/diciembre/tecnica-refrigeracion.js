// Evaluación Técnica | Refrigeración Industrial. Diagnóstico técnico (20 preguntas de alternativas, niveles básico, intermedio y avanzado).
// La clave de respuestas NO está aquí: vive en la tabla examen_claves de Supabase (sin acceso público)
// y la calificación la hacen las funciones calificar_respuesta / resultados_examen.
// Contenido tomado de Evaluacion_Tecnica_Especialidades_Friopacking.html (Ingeniería).
const encuesta = {
  id: 'tecnica-refrigeracion',
  titulo: "Evaluación Técnica | Refrigeración Industrial",
  descripcion: "Evaluación técnica del área de Ingeniería. Responda con fundamentos técnicos y criterios de ingeniería. Seleccione una sola alternativa por pregunta. Al enviar verá su puntaje.",
  respondedor: 'interno',
  examen: true,
  fotoObra: true,
  activa: false,  // se activa cuando el especialista entregue las preguntas corregidas
  duracion: '45–60 min',
  mes: 'Diciembre',
  publicada: '2026-12-01T09:02',  // fecha en que se subió al portal (orden en la portada)
  preguntas: [
    { id: 'nombre', tipo: 'texto', texto: 'Apellidos y nombres', requerida: true },
    { id: 'cargo', tipo: 'texto', texto: 'Cargo / Área', requerida: true },

    { id: 's1', tipo: 'seccion', texto: "Nivel básico · Fundamentos del ciclo frigorífico y sus componentes", icono: 'ingenieria' },
    {
      id: 'p1', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuáles son los cuatro componentes principales de un sistema de refrigeración por compresión de vapor y qué función cumple cada uno?",
      opciones: [
        "Compresor: eleva la presión y temperatura del vapor. Condensador: subenfría el vapor sin cambiar su fase. Expansión: eleva la presión del líquido antes del evaporador. Evaporador: rechaza hacia el exterior el calor absorbido en el recinto.",
        "Compresor: eleva la presión y temperatura del vapor. Condensador: rechaza el calor al exterior y condensa el refrigerante. Expansión: reduce presión y temperatura. Evaporador: absorbe el calor del recinto y evapora el refrigerante.",
        "Compresor: reduce la presión del vapor de descarga. Condensador: absorbe el calor del recinto refrigerado. Expansión: condensa el refrigerante a alta presión. Evaporador: evapora el aceite arrastrado por el refrigerante desde el compresor.",
        "Bomba de refrigerante: impulsa el líquido a alta presión. Condensador: evapora el refrigerante a baja presión. Válvula de retención: regula el sobrecalentamiento. Evaporador: condensa el gas de descarga dentro de la cámara.",
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "Explique la diferencia entre calor sensible y calor latente.",
      opciones: [
        "El sensible produce un cambio de estado sin variar la temperatura (p. ej., la evaporación del refrigerante en el evaporador); el latente cambia la temperatura de una sustancia sin cambiar su estado (p. ej., enfriar el aire que ingresa a la cámara).",
        "El sensible es el calor del aire de la cámara que se puede medir con un termómetro; el latente es el que queda almacenado en el aislamiento de los paneles y se libera hacia el recinto durante cada ciclo de deshielo.",
        "El sensible es el calor que el evaporador extrae del producto y el latente es el que el condensador rechaza al exterior; por eso ambos dependen solo de la temperatura ambiente y no del estado físico de la sustancia.",
        "El sensible cambia la temperatura de una sustancia sin cambiar su estado (p. ej., enfriar el aire que ingresa a la cámara); el latente produce un cambio de estado sin variar la temperatura (p. ej., la evaporación del refrigerante en el evaporador).",
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia entre temperatura de evaporación y temperatura de condensación? ¿Cómo influyen en el funcionamiento del sistema?",
      opciones: [
        "La de evaporación es la de ebullición del refrigerante en el evaporador; la de condensación, la de licuefacción en el condensador. Si baja la evaporación o sube la condensación, aumenta la relación de compresión, el trabajo del compresor crece y el COP baja.",
        "La de evaporación es la de ebullición del refrigerante en el evaporador; la de condensación, la de licuefacción en el condensador. Si sube la evaporación o baja la condensación, aumenta la relación de compresión, el trabajo del compresor crece y el COP baja.",
        "La de evaporación es la del aire a la salida del evaporador y la de condensación es la del aire exterior. Ambas solo influyen en la velocidad de los ventiladores, no en la relación de compresión ni en el trabajo del compresor.",
        "Ambas son la misma temperatura de saturación medida en distintos puntos del circuito; su diferencia se debe solo a la caída de presión en tuberías y no afecta la relación de compresión ni el consumo del compresor.",
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Qué función cumplen el refrigerante, el aceite lubricante y el filtro deshidratador dentro del sistema?",
      opciones: [
        "El refrigerante transporta el calor mediante cambios de fase; el aceite absorbe la humedad residual del circuito; el filtro deshidratador separa el aceite arrastrado en la descarga del compresor.",
        "El refrigerante lubrica las partes móviles del compresor; el aceite transporta el calor latente hacia el condensador; el filtro deshidratador regula el sobrecalentamiento a la salida del evaporador.",
        "El refrigerante transporta el calor mediante cambios de fase; el aceite reduce la fricción y sella holguras en el compresor; el filtro deshidratador retiene humedad, ácidos y partículas.",
        "El refrigerante transporta el calor en fase líquida sin cambiar de estado; el aceite sella las uniones de las tuberías; el filtro deshidratador retiene los gases no condensables del condensador.",
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Qué significan sobrecalentamiento (superheat) y subenfriamiento (subcooling) y por qué es importante medirlos?",
      opciones: [
        "Sobrecalentamiento: temperatura del vapor a la salida del evaporador menos su saturación (protege al compresor del líquido). Subenfriamiento: saturación menos la temperatura del líquido a la salida del condensador (evita flash-gas antes de la expansión).",
        "Sobrecalentamiento: temperatura del líquido a la salida del condensador menos su saturación (evita flash-gas antes de la expansión). Subenfriamiento: temperatura del vapor a la salida del evaporador menos su saturación (protege al compresor del líquido).",
        "Sobrecalentamiento: temperatura de descarga del compresor menos la de condensación (indica la carga de refrigerante). Subenfriamiento: temperatura del aire de la cámara menos la de evaporación (define el salto térmico del evaporador).",
        "Ambos expresan en grados la caída de presión de las tuberías; se miden para verificar los diámetros de las líneas de succión y de líquido, pero no influyen en la protección del compresor ni en la capacidad del sistema.",
      ],
    },
    {
      id: 'p6', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia entre una cámara de conservación y una cámara de congelación respecto de su operación y diseño?",
      opciones: [
        "La de conservación opera sobre 0 °C y requiere mayor paso de aletas por la escarcha; la de congelación opera entre −18 y −40 °C y prioriza una humedad relativa alta para evitar la deshidratación, con el mismo aislamiento que la de conservación.",
        "Ambas usan el mismo espesor de aislamiento y el mismo modelo de evaporador; solo cambian el setpoint y la capacidad del compresor, porque la barrera de vapor solo es necesaria en las cámaras que almacenan productos frescos.",
        "La de conservación opera sobre 0 °C y prioriza la humedad relativa para evitar mermas del producto fresco; la de congelación opera entre −18 y −40 °C y exige más aislamiento, barrera de vapor robusta y mayor paso de aletas por la escarcha.",
        "La de congelación opera entre 0 y 5 °C con humedad controlada y la de conservación entre −18 y −40 °C con deshielo por aire natural; la diferencia de diseño está únicamente en el tipo de puertas y cortinas de aire.",
      ],
    },
    {
      id: 'p7', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia operativa principal y la ventaja técnica de una válvula de expansión electrónica (EEV) frente a una válvula de expansión termostática (TEV) convencional en sistemas de refrigeración industrial?",
      opciones: [
        "La TEV usa un motor paso a paso gobernado por un controlador con sensores de presión y temperatura, y logra un control preciso del sobrecalentamiento incluso a carga parcial; la EEV es mecánica (bulbo y diafragma) y responde con más histéresis.",
        "La EEV regula la presión de condensación y la TEV el sobrecalentamiento; por eso la EEV se instala en la línea de descarga y la TEV a la entrada del evaporador, y en sistemas industriales suelen trabajar juntas en el mismo circuito.",
        "Ambas regulan el sobrecalentamiento con el mismo principio de bulbo y diafragma; la EEV solo incorpora una solenoide de cierre, por lo que su ventaja principal es evitar la migración de refrigerante durante las paradas.",
        "La EEV usa un motor paso a paso gobernado por un controlador con sensores de presión y temperatura, y logra un control preciso del sobrecalentamiento incluso a carga parcial; la TEV es mecánica (bulbo y diafragma) y responde con más histéresis.",
      ],
    },

    { id: 's2', tipo: 'seccion', texto: "Nivel intermedio · Selección de equipos, cargas térmicas y operación", icono: 'ingenieria' },
    {
      id: 'p8', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué componentes de la carga térmica consideraría para dimensionar una cámara frigorífica (producto, infiltraciones, transmisión, personas y equipos)?",
      opciones: [
        "Transmisión por paredes, techo y piso; carga del producto (sensible, latente de congelación y respiración si aplica); personas y equipos internos. La infiltración por apertura de puertas se desprecia porque las cortinas de aire la eliminan por completo.",
        "Transmisión por paredes, techo y piso; carga del producto (sensible, latente de congelación y respiración si aplica); infiltración por puertas; personas; y equipos internos (ventiladores, iluminación, montacargas), más un factor de seguridad.",
        "Solo la transmisión por la envolvente y la carga del producto; las personas, los equipos y las infiltraciones se cubren con el factor de seguridad, porque en conjunto representan menos del 2 % de la carga total de cualquier cámara.",
        "El volumen interior de la cámara multiplicado por un ratio de kW/m³ según la temperatura de régimen, más la potencia de los equipos existentes; el detalle por componentes solo se justifica en cámaras de congelación.",
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "Una cámara frigorífica no alcanza la temperatura de diseño. Describa una secuencia de diagnóstico que permita distinguir fallas de refrigeración, control, aislamiento y operación.",
      opciones: [
        "Agregar refrigerante hasta normalizar la presión de succión; si la cámara sigue sin enfriar, reemplazar la válvula de expansión y luego el compresor, porque la causa casi siempre es una fuga o un equipo desgastado por el uso.",
        "Cambiar primero los sensores de temperatura y el controlador, porque son la causa más frecuente; si persiste, revisar el aislamiento con termografía y, solo al final, medir presiones y sobrecalentamiento del circuito frigorífico y la carga de refrigerante.",
        "Revisar primero control y operación (setpoints, ventiladores, deshielos, apertura de la válvula de expansión); luego el circuito (presiones, sobrecalentamiento, carga de refrigerante); y al final aislamiento, puertas, sellos y uso de la cámara.",
        "Medir el aislamiento eléctrico de los devanados del compresor, verificar el caudal de agua de la torre y reprogramar el PLC; si la falla persiste, vaciar el recibidor de líquido para comprobar la carga real de refrigerante.",
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Cómo seleccionaría un evaporador y qué criterios utilizaría para definir el diferencial de temperatura, el caudal de aire y el deshielo?",
      opciones: [
        "Según la capacidad de diseño, el producto y la humedad requerida: ΔT de 5 a 8 K (menor en frescos para conservar la humedad); caudal de aire por recirculaciones por hora y alcance del dardo; y deshielo (eléctrico, gas caliente o agua) según el régimen.",
        "Según la capacidad de diseño, el producto y la humedad requerida: ΔT de 12 a 15 K en frescos para deshumidificar; caudal de aire mínimo para no resecar el producto; y deshielo por aire natural en todas las cámaras que operan bajo 0 °C, sin importar el producto.",
        "Según el área de paneles de la cámara: ΔT fijo de 10 K para cualquier producto; caudal de aire igual a una renovación del volumen de la cámara por hora; y deshielo eléctrico temporizado sin sensor de fin de deshielo en todos los casos.",
        "Según la potencia del compresor existente: ΔT definido por la presión de condensación; caudal de aire según el diámetro de la línea de succión; y deshielo por inversión del flujo de aceite tanto en regímenes positivos como negativos.",
      ],
    },
    {
      id: 'p11', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué instrumentos y medidas de seguridad son necesarios antes de revisar un sistema frigorífico presurizado?",
      opciones: [
        "EPP básico (casco, lentes y guantes de cuero), mantener el compresor en marcha para estabilizar presiones durante la inspección y aflojar las bridas de forma gradual para ir liberando la presión residual del tramo.",
        "Bloqueo y etiquetado solo del tablero eléctrico, porque las válvulas manuales no requieren bloqueo; manómetros y termómetro infrarrojo, y venteo del refrigerante dentro del cuarto de máquinas para despresurizar el tramo antes de intervenir.",
        "Detector de fugas y manómetros calibrados, despresurizar el tramo liberando el refrigerante a la atmósfera y abrir el equipo; el respirador solo hace falta si la concentración supera el límite inferior de inflamabilidad.",
        "EPP según el refrigerante (lentes, guantes y careta o respirador si es amoníaco), bloqueo y etiquetado de tableros y válvulas, manómetros calibrados y detector de fugas, y confirmar la presión del tramo antes de cualquier apertura.",
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué condiciones se deben analizar para seleccionar el compresor y verificar su capacidad en las condiciones reales de evaporación y condensación?",
      opciones: [
        "Capacidad y potencia en las condiciones nominales del catálogo (EN 12900), sin corregir por las temperaturas reales de evaporación y condensación, porque esa diferencia ya queda cubierta con el factor de seguridad de la carga térmica.",
        "Capacidad y potencia a las temperaturas reales de evaporación y condensación con el software del fabricante, verificando envolvente de operación, sobrecalentamiento, subenfriamiento, relación de compresión, temperatura de descarga y rango del VFD.",
        "La potencia eléctrica de placa y el desplazamiento volumétrico, asumiendo que la capacidad frigorífica se mantiene constante para cualquier temperatura de evaporación mientras la relación de compresión sea menor a 10.",
        "El caudal másico calculado con el diagrama presión-entalpía y el área del condensador; la envolvente de operación del fabricante solo se revisa en compresores de tornillo, no en los semiherméticos de pistón.",
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "Explique ¿cómo afectan la suciedad del condensador, la presencia de gases no condensables y la temperatura ambiente al consumo energético?",
      opciones: [
        "Bajan la presión de condensación, porque el aire atrapado y la suciedad aíslan térmicamente el condensador; el compresor trabaja con menor relación de compresión y el consumo baja, aunque se reduce algo la capacidad frigorífica.",
        "Solo afectan a la presión de evaporación: el evaporador recibe líquido más caliente y acumula más escarcha, lo que obliga a hacer más deshielos, pero la potencia absorbida por el compresor no cambia de forma apreciable.",
        "Elevan la presión y temperatura de condensación: la suciedad y los no condensables reducen el rechazo de calor y la mayor temperatura ambiente reduce el salto térmico. Sube la relación de compresión, aumenta la potencia absorbida (kW/TR) y cae el COP.",
        "Elevan la presión de condensación, pero el consumo no cambia porque la válvula de expansión y el recibidor de líquido compensan la diferencia; el único efecto es un aumento de la temperatura de descarga del compresor.",
      ],
    },
    {
      id: 'p14', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué controles y protecciones deben incorporarse en un sistema de refrigeración industrial para prevenir retorno de líquido, alta presión y falta de aceite?",
      opciones: [
        "Retorno de líquido: acumulador o separador de succión y control del sobrecalentamiento. Alta presión: presostato de alta con rearme manual y válvulas de alivio. Falta de aceite: control diferencial de aceite (OPD), sensor de nivel y separador de aceite.",
        "Retorno de líquido: filtro deshidratador en la línea de succión. Alta presión: presostato de baja con rearme automático. Falta de aceite: resistencia de cárter energizada durante la marcha para mantener la viscosidad del aceite.",
        "Retorno de líquido: presostato de alta con rearme manual. Alta presión: acumulador de succión con serpentín interno. Falta de aceite: válvula de retención en la línea de gas caliente para evitar que el aceite migre al evaporador durante las paradas del sistema.",
        "Retorno de líquido: reducir la velocidad de los ventiladores del evaporador. Alta presión: termostato de ambiente en la sala de máquinas. Falta de aceite: cerrar parcialmente la válvula de descarga para subir la presión del cárter.",
      ],
    },

    { id: 's3', tipo: 'seccion', texto: "Nivel avanzado · Ingeniería de detalle, eficiencia y puesta en marcha", icono: 'ingenieria' },
    {
      id: 'p15', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo explicaría la metodología para calcular la carga frigorífica de una cámara de almacenamiento de alimentos, indicando datos de entrada, factores de simultaneidad y de seguridad?",
      opciones: [
        "Con el volumen de la cámara y un ratio de kW/m³ tomado de cámaras similares se obtiene la carga, y se le aplica un factor de simultaneidad de 1,5 y un factor de seguridad de 30 % para cubrir el producto, las personas y las infiltraciones.",
        "Con los datos del producto y la temperatura de régimen se calcula solo la carga del producto; la transmisión y las infiltraciones se estiman como un 10 % de esa carga y no se aplica ningún factor de simultaneidad ni de seguridad.",
        "Se suma la potencia de los evaporadores instalados en cámaras parecidas y se corrige por la diferencia de volumen; el factor de seguridad se elige según la temperatura exterior máxima histórica registrada en el sitio del proyecto.",
        "Con la geometría, el aislamiento, las temperaturas de diseño, el producto (masa, calor específico), renovaciones, personas y equipos se suman todas las ganancias; se aplica simultaneidad, porque los picos no coinciden, y un factor de seguridad de 10 a 15 %.",
      ],
    },
    {
      id: 'p16', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "Para una planta con varios compresores en paralelo, ¿cuál sería una estrategia de secuenciamiento y control de capacidad que mantenga estable la presión de succión y minimice el consumo energético?",
      opciones: [
        "Todos los compresores operan a la vez con la válvula deslizante al mismo porcentaje de carga, porque repartir la carga en partes iguales entre las máquinas siempre da el menor consumo específico (kW/TR) y el menor desgaste en cualquier condición de carga.",
        "Un compresor con VFD modula de forma continua para mantener estable la succión y absorber las variaciones; el PLC agrega o retira compresores de etapa fija según la demanda, con rotación de horas y tiempos mínimos que evitan ciclos cortos.",
        "El VFD se instala en el último compresor que entra y los demás arrancan y paran por presostato de baja sin retardos, para que la presión de succión siga a la carga con la mayor rapidez posible y sin ninguna banda muerta.",
        "Los compresores se encienden y apagan según la temperatura de cada cámara, sin control por presión de succión, y el variador se dedica a regular la velocidad de los ventiladores del condensador evaporativo.",
      ],
    },
    {
      id: 'p17', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo se comporta el Coeficiente de Desempeño (COP) de un compresor de tornillo industrial a cargas parciales al comparar la regulación de capacidad mediante variación de velocidad con Variador de Frecuencia (VFD) frente a la regulación mecánica mediante válvula deslizante (slide valve) a velocidad constante?",
      opciones: [
        "Con VFD el COP a carga parcial suele ser mejor: reduce el caudal sin estrangulamiento interno. Con válvula deslizante a velocidad constante parte del gas recircula y cae la eficiencia isentrópica, sobre todo con cargas bajas.",
        "Con válvula deslizante el COP a carga parcial es mejor: el motor se mantiene en su punto de máxima eficiencia a velocidad constante, mientras que el VFD aumenta las pérdidas en el rotor, en el motor y en el propio variador a baja velocidad.",
        "El COP es el mismo con ambos métodos para un mismo porcentaje de carga, porque la eficiencia del tornillo no depende del método de control de capacidad, sino solo de la relación de compresión de trabajo.",
        "Con VFD el COP es mejor solo por encima del 90 % de carga; por debajo de ese punto la válvula deslizante es más eficiente, porque el variador introduce armónicos que elevan el consumo del motor eléctrico.",
      ],
    },
    {
      id: 'p18', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "Durante la puesta en marcha se presentan escarcha anormal en la línea de succión, bajo sobrecalentamiento y golpes de líquido. ¿Qué procedimiento de diagnóstico y medidas correctivas aplicaría?",
      opciones: [
        "Mantener el compresor en marcha y agregar refrigerante para subir la presión de succión; abrir más la válvula de expansión para que el evaporador trabaje inundado y así la escarcha de la succión se derrita con el aumento de presión y temperatura de evaporación.",
        "Subir la presión de condensación reduciendo los ventiladores del condensador y llevar el compresor al 100 % de velocidad, para que el exceso de líquido termine de evaporarse en la línea de succión antes de llegar al cárter.",
        "Detener el compresor; revisar la posición, fijación y aislamiento del bulbo de la TEV o la configuración de la EEV, los ventiladores y el flujo de aire del evaporador; luego reajustar el sobrecalentamiento (≈5–7 K) y verificar el acumulador de succión.",
        "Cambiar el aceite del compresor por uno de mayor viscosidad para amortiguar los golpes y desactivar las resistencias de deshielo, ya que la escarcha en la línea de succión se debe a ciclos de deshielo demasiado largos.",
      ],
    },
    {
      id: 'p19', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "En su experiencia, ¿cuál sería el procedimiento técnico correcto para la puesta en marcha de un sistema de refrigeración y aceptación de las instalaciones?",
      opciones: [
        "1) Vacío profundo (< 500 micrones en freón). 2) Barrido y prueba de presión con nitrógeno. 3) Carga de refrigerante por el recibidor con los compresores en marcha. 4) Inspección mecánica, sentido de giro y calibración de protecciones. 5) Entrega de protocolos y as-built.",
        "1) Inspección general de la instalación. 2) Prueba de presión con aire comprimido del taller en todo el circuito. 3) Vacío con los manómetros de refrigeración. 4) Carga de refrigerante en fase vapor por la succión. 5) Arranque y registro de presiones y amperajes.",
        "1) Torque de borneras y continuidad de motores. 2) Vacío de 1 hora con bomba de 6 CFM. 3) Carga de refrigerante hasta ¾ del visor del recibidor. 4) Prueba de fugas con la presión del propio refrigerante. 5) Aceptación si la cámara llega al setpoint.",
        "1) Inspección mecánica y eléctrica, y calibración de protecciones. 2) Barrido y prueba de presión con nitrógeno, y vacío profundo (< 500 micrones en freón). 3) Carga de aceite y refrigerante. 4) Arranque gradual midiendo presiones, SH, SC y amperajes. 5) Aceptación con protocolos y as-built.",
      ],
    },
    {
      id: 'p20', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo compararía técnica y económicamente dos alternativas de refrigeración industrial, considerando refrigerante, seguridad, eficiencia estacional, mantenimiento y costo de ciclo de vida?",
      opciones: [
        "Comparando solo el CAPEX y la potencia instalada de los compresores, porque la diferencia de eficiencia estacional entre refrigerantes es marginal y los requisitos de seguridad y detección son los mismos para cualquier refrigerante, natural o sintético.",
        "Con un análisis multicriterio de costo de ciclo de vida (LCC): seguridad y normativa (clase ASHRAE, límites de carga, ODP y GWP), eficiencia estacional según el perfil anual de carga y clima, mantenimiento y repuestos, y CAPEX frente a OPEX.",
        "Comparando el COP en condiciones nominales de verano y el costo del refrigerante por kilo; el amoníaco resulta siempre la mejor opción técnica y económica, sin importar la capacidad de la planta ni su ubicación.",
        "Comparando la miscibilidad del aceite con cada refrigerante y su efecto en la transferencia de calor; el consumo eléctrico pesa poco en el ciclo de vida, así que el costo de mantenimiento define la mejor alternativa.",
      ],
    },
  ],
}

export default encuesta
