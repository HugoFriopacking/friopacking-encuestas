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
        "Compresor (reduce la presión y temperatura), Condensador (absorbe el calor del recinto), Válvula de expansión (comprime el gas) y Evaporador (rechaza el calor hacia el exterior).",
        "Bomba centrífuga (impulsa el refrigerante líquido), Condensador (convierte el gas en sólido), Válvula de retención (regula el caudal másico) y Evaporador (genera calor para la cámara).",
        "Compresor (eleva la presión y temperatura del vapor), Condensador (rechaza el calor absorbido hacia el exterior y condensa el gas), Dispositivo de expansión (reduce drásticamente la presión y temperatura) y Evaporador (absorbe el calor del recinto y evapora el refrigerante).",
        "Compresor (filtra las impurezas del aceite), Condensador ( evapora el líquido a baja presión), Válvula de expansión (eleva la presión del sistema) y Evaporador (condensa el gas de descarga).",
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "Explique la diferencia entre calor sensible y calor latente.",
      opciones: [
        "El calor sensible produce cambio de estado físico en el refrigerante, mientras que el calor latente altera únicamente la temperatura del aire sin cambiar su fase.",
        "El calor sensible es el que produce un cambio de temperatura en una sustancia sin alterar su estado físico (ej. enfriar el aire exterior que ingresa a la cámara), y el calor latente es el que provoca un cambio de estado físico (sólido, líquido o gas) sin que varíe la temperatura (ej. el cambio de fase del amoníaco en el evaporador).",
        "El calor sensible y el calor latente son exactamente el mismo fenómeno térmico, diferenciándose únicamente en si el sistema opera con amoníaco o con freón.",
        "El calor sensible absorbe energía de las paredes del recinto, mientras que el calor latente expulsa energía exclusivamente a través del compresor y el aceite lubricante.",
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia entre temperatura de evaporación y temperatura de condensación? ¿Cómo influyen en el funcionamiento del sistema?",
      opciones: [
        "La temperatura de evaporación mide el calor ambiental exterior y la de condensación mide el frío dentro de la cámara, influenciando únicamente la velocidad de los ventiladores del evaporador.",
        "La temperatura de evaporación es la de ebullición del refrigerante dentro del evaporador (define la temperatura del recinto) y la de condensación es la de licuefacción en el condensador (depende del medio externo). Ambas determinan la relación de compresión: a menor evaporación o mayor condensación, mayor es el trabajo del compresor y menor su eficiencia (COP).",
        "Ambas temperaturas representan exactamente el mismo punto termodinámico del ciclo, pero medida una en el lado de alta presión y la otra en el acumulador de succión.",
        "La temperatura de evaporación regula la cantidad de aceite en el compresor, mientras que la temperatura de condensación controla el deshielo automático de las aletas.",
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Qué función cumplen el refrigerante, el aceite lubricante y el filtro deshidratador dentro del sistema?",
      opciones: [
        "El refrigerante transporta el calor sensible del recinto, el aceite lubricante absorbe la humedad residual del circuito y el filtro deshidratador eleva la presión de descarga del compresor.",
        "El refrigerante lubrica las partes mecánicas móviles del sistema, el aceite transporta el calor latente hacia el exterior y el filtro deshidratador controla de forma autónoma el sobrecalentamiento de la expansión.",
        "El refrigerante actúa como agente de limpieza y sellado de tuberías, el aceite genera el cambio de fase en el evaporador y el filtro deshidratador retiene los gases no condensables acumulados en el condensador.",
        "El refrigerante transporta el calor mediante cambios de fase sucesivos, el aceite lubricante reduce la fricción y sella holguras mecánicas en el compresor, y el filtro deshidratador retiene humedad, ácidos y partículas sólidas.",
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Qué significan sobrecalentamiento (superheat) y subenfriamiento (subcooling) y por qué es importante medirlos?",
      opciones: [
        "El sobrecalentamiento es la diferencia entre la temperatura de condensación y el líquido subenfriado, y su medición sirve exclusivamente para calibrar la presión de aceite del compresor.",
        "El subenfriamiento es el incremento de temperatura del vapor a la salida de descarga, fundamental para evitar que llegue gas saturado al colector de aspiración.",
        "El sobrecalentamiento es la diferencia entre la temperatura real del vapor a la salida del evaporador y su temperatura de saturación (evita golpes de líquido en el compresor); el subenfriamiento es la diferencia entre la temperatura del líquido a la salida del condensador y su saturación (evita flash-gas antes de la expansión).",
        "El sobrecalentamiento y el subenfriamiento son parámetros que miden exclusivamente la caída de presión estática en las líneas de tuberías de interconexión.",
      ],
    },
    {
      id: 'p6', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia entre una cámara de conservación y una cámara de congelación respecto de su operación y diseño?",
      opciones: [
        "Una cámara de conservación opera exclusivamente a temperaturas negativas profundas con paneles de poliuretano delgados, mientras que la de congelación opera sobre 10°C requiriendo un control estricto de humedad relativa para congelar productos frescos.",
        "La cámara de conservación y la de congelación utilizan exactamente el mismo espesor de aislamiento y el mismo paso de aletas en el evaporador, diferenciándose únicamente en la capacidad del compresor principal.",
        "La cámara de congelación prioriza el control estricto de la humedad relativa entre 85% y 95% para evitar la deshidratación de productos frescos, mientras que la de conservación opera bajo -40°C con sistemas de deshielo exclusivamente por aire natural.",
        "La cámara de conservación opera sobre 0°C priorizando el control estricto de la humedad relativa para evitar la deshidratación y merma del producto fresco; la congelación opera a temperaturas negativas profundas (-18°C a -40°C), exigiendo mayor espesor de aislamiento, barreras de vapor robustas y pasos de aletas más amplios en el evaporador para la acumulación de escarcha.",
      ],
    },
    {
      id: 'p7', tipo: 'alternativa', nivel: "Básico", area: "Refrigeración", requerida: true,
      texto: "¿Cuál es la diferencia operativa principal y la ventaja técnica de una válvula de expansión electrónica (EEV) frente a una válvula de expansión termostática (TEV) convencional en sistemas de refrigeración industrial?",
      opciones: [
        "La TEV utiliza un motor paso a paso gobernado por un controlador electrónico basado en sensores de presión y temperatura, lo que permite un control extremadamente preciso del sobrecalentamiento incluso a carga parcial, mientras que la EEV opera mecánicamente mediante un bulbo sensor y un diafragma, teniendo mayor histéresis y menor capacidad de respuesta ante fluctuaciones amplias de carga térmica.",
        "La EEV utiliza un motor paso a paso gobernado por un controlador electrónico basado en sensores de presión y temperatura, lo que permite un control extremadamente preciso del sobrecalentamiento incluso a carga parcial, mientras que la TEV opera mecánicamente mediante un bulbo sensor y un diafragma, teniendo mayor histéresis y menor capacidad de respuesta ante fluctuaciones amplias de carga térmica.",
        "La TEV incorpora un microprocesador digital de alta velocidad que ajusta la presión de condensación de forma autónoma, mientras que la EEV es un dispositivo puramente mecánico limitado a sistemas pequeños de expansión seca con halocarburos.",
        "Ambas válvulas operan exactamente bajo el mismo principio de fuelle mecánico por presión diferencial, diferenciándose únicamente en que la EEV se ubica en la línea de descarga del compresor y la TEV en el colector de retorno de líquido.",
      ],
    },

    { id: 's2', tipo: 'seccion', texto: "Nivel intermedio · Selección de equipos, cargas térmicas y operación", icono: 'ingenieria' },
    {
      id: 'p8', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué componentes de la carga térmica consideraría para dimensionar una cámara frigorífica (producto, infiltraciones, transmisión, personas y equipos)?",
      opciones: [
        "Se deben calcular e integrar la transmisión de calor a través de envolventes (paredes, techo y piso), la carga por producto (calor sensible de enfriamiento, calor latente de congelación y calor de respiración si aplica), las infiltraciones de aire exterior por apertura de puertas, el calor disipado por personas en operancia y el calor generado por equipos internos (motores de ventiladores, iluminación y carretillas).",
        "Se dimensiona exclusivamente en función de la capacidad volumétrica total en metros cúbicos de la cámara y el caudal másico nominal del refrigerante en la línea de líquido, despreciando personas e infiltraciones por ser variables estacionales menores.",
        "Se calcula considerando únicamente el flujo de calor por transmisión en las paredes aisladas y la potencia eléctrica instalada del compresor principal, asumiendo que el calor del producto y el de los equipos se autorregulan mediante los ciclos de deshielo.",
        "Se deben calcular e integrar la transmisión de calor a través de envolventes (paredes, techo y piso), la carga por producto (calor sensible de enfriamiento, calor latente de congelación y calor de respiración si aplica), las infiltraciones de aire exterior por apertura de puertas, el calor disipado por personas en operancia y el calor generado por equipos internos (motores de ventiladores, iluminación y montacargas) y se incluye un factor de seguridad entre 5 al 10%.",
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "Una cámara frigorífica no alcanza la temperatura de diseño. Describa una secuencia de diagnóstico que permita distinguir fallas de refrigeración, control, aislamiento y operación.",
      opciones: [
        "Incrementar de inmediato la relación de compresión del compresor cerrando la válvula de servicio del condensador, reiniciar el tablero eléctrico general y purgar todo el aceite del cárter para verificar si hay presencia de humedad en el circuito de baja.",
        "Verificar los sensores de temperatura del evaporador, verificar la caída de tensión eléctrica en las resistencias de deshielo y revisar que la falla no se debe a un defecto en la barrera de vapor de los paneles perimetrales.",
        "Realizar una secuencia lógica de verificación: primero chequear el control y la operación (setpoints, apertura de válvula de expansión y funcionamiento de ventiladores); luego evaluar refrigeración (presiones de succión/descarga, sobrecalentamiento y nivel/carga de refrigerante); y finalmente inspeccionar posibles fugas térmicas o daños estructurales en el aislamiento y sellado de puertas.",
        "Medir el aislamiento eléctrico de los devanados del compresor con un óhmetro, comprobar el caudal volumétrico de agua en la torre de enfriamiento y vaciar completamente el tanque recibidor de líquido para reconfigurar el software del PLC.",
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Cómo seleccionaría un evaporador y qué criterios utilizaría para definir el diferencial de temperatura, el caudal de aire y el deshielo?",
      opciones: [
        "Se selecciona dimensionando el equipo según el área geométrica de los paneles aislados, fijando un salto térmico (ΔT) constante de 15K para evitar la deshidratación y un sistema de deshielo basado en la inversión automática del flujo de aceite.",
        "Se calcula multiplicando la potencia nominal del compresor por el volumen total de la cámara, estableciendo un caudal de aire estático y un deshielo por inyección directa de agua caliente al colector de succión.",
        "Se determina basándose en la presión estática de descarga y el caudal másico de la válvula de expansión, utilizando un ΔT de 6K y un sistema de deshielo por resistencias eléctricas temporizadas sin sensor de fin de ciclo.",
        "Se selecciona cruzando la capacidad frigorífica total de diseño, el tipo de producto almacenado y la humedad relativa requerida. El diferencial de temperatura (ΔT) se define típicamente entre 5K y 8K (menor ΔT para conservar humedad en frescos, mayor ΔT en congelación para evitar deshidratación excesiva); el caudal de aire se calcula según el volumen de la cámara y las tasas de recirculación horaria necesarias; y el método de deshielo (eléctrico, gas caliente o agua) se elige según la temperatura de régimen (positivo o negativo) y la carga latente de escarcha acumulada.",
      ],
    },
    {
      id: 'p11', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué instrumentos y medidas de seguridad son necesarios antes de revisar un sistema frigorífico presurizado?",
      opciones: [
        "Instrumentos de medición láser de temperatura y guantes de látex estándar, asegurando únicamente que el compresor esté encendido para mantener la presión de línea estable durante la inspección visual.",
        "Uso obligatorio de EPP completo (casco, chaleco reflectivo, gafas de protección, guantes de seguridad, calzado dieléctrico y máscara específica según el refrigerante como amoníaco), aplicación estricta de bloqueo y etiquetado en válvulas de aislamiento y tableros, uso, verificando que se conozca y controle el nivel de presión antes de cualquier apertura mecánica.",
        "Multímetro digital para medir voltaje de la válvula solenoide, pinza amperimétrica en el tablero eléctrico principal y una llave Stillson para aflojar bridas directamente sin necesidad de verificar el estado de la presión interna.",
        "Termómetro infrarrojo y un vacuómetro digital de campo, procediendo a purgar el gas presurizado directamente hacia la atmósfera del cuarto de máquinas para acelerar la inspección visual de las uniones soldadas.",
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué condiciones se deben analizar para seleccionar el compresor y verificar su capacidad en las condiciones reales de evaporación y condensación?",
      opciones: [
        "Se debe contrastar la carga térmica y la capacidad frigorífica del compresor a las temperaturas de evaporación y condensación, revisar los límites de operación del equipo los diagramas de rendimiento del fabricante (tablas o software de selección), el subenfriamiento del líquido antes de la expansión, el sobrecalentamiento útil en la aspiración y la frecuencia de operación (si cuenta con VFD). Asimismo, se debe verificar el desplazamiento volumétrico efectivo, la potencia eléctrica del equipo, la relación de compresión límite del modelo, la temperatura estimada de descarga para evitar la degradación del aceite y la capacidad de rechazo que debe tener el condensador bajo las condiciones climáticas del sitio.",
        "Se selecciona considerando únicamente la potencia eléctrica nominal del motor en kilovatios (kW) y el volumen geométrico total del recinto, asumiendo que el compresor opera con una relación de compresión constante del 100% independiente de las variaciones climáticas exteriores.",
        "Se calcula multiplicando el área total de intercambio del condensador evaporativo por el caudal de purga de agua, utilizando un factor de desplazamiento estándar que desprecia los efectos del subenfriamiento y el sobrecalentamiento.",
        "Se determina midiendo el nivel de aceite en el cárter durante las primeras horas de marcha en vacío y aplicando un coeficiente fijo basado exclusivamente en el coeficiente global de transmisión térmica de los paneles frigoríficos.",
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "Explique ¿cómo afectan la suciedad del condensador, la presencia de gases no condensables y la temperatura ambiente al consumo energético?",
      opciones: [
        "Provocan una disminución directa en la presión de alta y reducen el trabajo mecánico del compresor, lo que genera un ahorro energético temporal en el sistema de refrigeración.",
        "Todos estos factores elevan la presión y la temperatura de condensación. La suciedad en las superficies de transferencia y los gases no condensables (como el aire atrapado) deterioran la capacidad de rechazo de calor, mientras que una mayor temperatura ambiente reduce el salto térmico con el medio externo. Esto fuerza al compresor a trabajar con una mayor relación de compresión, incrementando drásticamente su potencia absorbida (kW por tonelada de refrigeración) y derrumbando el coeficiente de desempeño (COP) del sistema.",
        "Afectan exclusivamente a la temperatura de evaporación en el lado de baja presión, congelando el retorno de aceite al cárter y reduciendo el consumo eléctrico debido a la menor densidad del vapor aspirado.",
        "No generan alteraciones en el consumo energético global, ya que el sistema compensa automáticamente estas desviaciones mediante la regulación del tanque recibidor de líquido y el sobrecalentamiento de la válvula de expansión.",
      ],
    },
    {
      id: 'p14', tipo: 'alternativa', nivel: "Intermedio", area: "Refrigeración", requerida: true,
      texto: "¿Qué controles y protecciones deben incorporarse en un sistema de refrigeración industrial para prevenir retorno de líquido, alta presión y falta de aceite?",
      opciones: [
        "Se instala una válvula solenoide de líquido controlada por sensor de temperatura para el retorno de líquido, un transductor de presión para lectura de presiones en la descarga y succión, y un filtro deshidratador en la aspiración para garantizar la limpieza del sistema y del aceite.",
        "Para evitar el retorno de líquido se reduce la velocidad de los ventiladores del evaporador; para la alta presión se instala un acumulador de succión con serpentín interno; y para la falta de aceite se cierra parcialmente la válvula de servicio de descarga para elevar el diferencial del cárter.",
        "Para prevenir el retorno de líquido se incorporan acumuladores de succión (trampas de líquido), interruptores de nivel alto en recipientes y control preciso del sobrecalentamiento; para la alta presión se instalan presostatos de corte de alta (HP) con rearme manual, válvulas de seguridad (alivio) calibradas y transmisores de presión; y para la falta de aceite se utilizan presostatos diferenciales de aceite (OPD), interruptores de nivel ópticos/flotadores en el cárter y separadores de aceite eficientes con retorno controlado.",
        "Se emplean válvulas de retención (check) en la línea de gas caliente para frenar el retorno de líquido, termostatos de ambiente en la sala de máquinas para controlar la alta presión y resistencias de cárter encendidas de forma continua durante la marcha para suplir la falta de aceite.",
      ],
    },

    { id: 's3', tipo: 'seccion', texto: "Nivel avanzado · Ingeniería de detalle, eficiencia y puesta en marcha", icono: 'ingenieria' },
    {
      id: 'p15', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo explicaría la metodología para calcular la carga frigorífica de una cámara de almacenamiento de alimentos, indicando datos de entrada, factores de simultaneidad y de seguridad?",
      opciones: [
        "Se calcula multiplicando el volumen geométrico total en metros cúbicos de la cámara por un coeficiente fijo de capacidad por metros cúbicos, asumiendo los factores de simultaneidad y de seguridad conservadores para compensar cualquier error de cálculo.",
        "Se determina en función de la potencia nominal de evaporadores instalados en cámaras anteriores o existentes, unidades condensadoras de salas de máquinas y placas de compresores, adicionando un factor de seguridad basado el aumento de la temperatura global.",
        "Se determina revisando la temperatura interna que se desea alcanzar, el tipo, cantidad de producto y su tiempo de enfriamiento, volumen del ambiente a refrigerar y tomando como referencia otras cámaras similares y equipos que se han instalado anteriormente, considerando evaporación y condensación flotante de acuerdo a la demanda térmica.",
        "Se determina sistemáticamente todos los componentes de ganancia térmica: datos de entrada (geometría, propiedades del aislamiento, temperaturas de diseño exterior e interior, masa, calor específico y temperatura de ingreso del producto, tasas de renovación de aire, personal y potencia de equipos). Se suman la transmisión por envolvente, la carga por producto (sensible, latente y respiración), infiltraciones, personas y equipos. Se aplican factores de simultaneidad para evitar sobredimensionamientos al no coincidir los picos máximos de todas las cargas al mismo tiempo, y se aplica un factor de seguridad global (generalmente entre 10% y 15%) para absorber variaciones imprevistas en la operación real de planta.",
      ],
    },
    {
      id: 'p16', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "Para una planta con varios compresores en paralelo, ¿cuál sería una estrategia de secuenciamiento y control de capacidad que mantenga estable la presión de succión y minimice el consumo energético?",
      opciones: [
        "Operar todos los compresores en paralelo de forma simultánea a su máxima frecuencia fija mediante un sistema de arranque directo, utilizando los compresores chicos exclusivamente como auxiliares para vencer la carga térmica de una manera eficiente.",
        "La estrategia óptima consiste en utilizar al menos un compresor acoplado a un variador de frecuencia (VFD) para realizar el ajuste fino y absorber las fluctuaciones transitorias de la carga térmica, manteniendo una presión de succión sumamente estable. Se complementa con un compresor piloto (de menor capacidad) para escalones iniciales y compresores de tornillo adicionales de etapas fijas. El controlador (PLC) secuencia la entrada y salida de los compresores fijos según la demanda, mientras el VFD modula de forma continua su velocidad, evitando los arranques frecuentes (short cycling) y optimizando el consumo específico de energía (kW/TR).",
        "Apagar secuencialmente todos los compresores cada vez que la temperatura de la cámara baje 1°C por debajo del setpoint, permitiendo que el sistema descanse y utilizando el variador de frecuencia exclusivamente para regular el caudal de agua en la torre de enfriamiento.",
        "Desconectar los sensores de presión de succión y gobernar el banco de compresores basándose únicamente en la temperatura ambiente exterior y el caudal másico medido a la salida de la válvula de expansión electrónica.",
      ],
    },
    {
      id: 'p17', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo se comporta el Coeficiente de Desempeño (COP) de un compresor de tornillo industrial a cargas parciales al comparar la regulación de capacidad mediante variación de velocidad con Variador de Frecuencia (VFD) frente a la regulación mecánica mediante válvula deslizante (slide valve) a velocidad constante?",
      opciones: [
        "La válvula deslizante ofrece siempre un COP superior al VFD porque al operar a velocidad constante de diseño garantiza que el motor eléctrico no pierda eficiencia al mantener una velocidad constante y sufra pérdidas térmicas por fricción, mientras que el VFD al bajar la velocidad incrementa las pérdidas mecánicas en el rotor.",
        "Ambos métodos presentan exactamente el mismo rendimiento energético y el mismo COP al mismo porcentaje de carga, ya que la eficiencia volumétrica del tornillo es independiente del método de control de capacidad seleccionado.",
        "La regulación por VFD suele ofrecer un mejor COP a cargas parciales porque reduce el desplazamiento volumétrico real ajustándose a la masa de refrigerante requerida sin pérdidas por estrangulamiento interno, además de aprovechar la caída de la temperatura de condensación a menor velocidad. En contraste, la válvula deslizante (slide valve) a velocidad constante descarga el gas mediante un bypass interno o reduce la longitud útil de compresión, lo que genera pérdidas por recirculación y un deterioro notable de la eficiencia isentrópica a bajas cargas.",
        "El VFD empeora drásticamente el COP a cargas parciales debido al deslizamiento entre las fases eléctricas del motor, siendo la válvula deslizante el único sistema capaz de mantener un COP optimo desde el 10% hasta el 100% de la carga térmica.",
      ],
    },
    {
      id: 'p18', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "Durante la puesta en marcha se presentan escarcha anormal en la línea de succión, bajo sobrecalentamiento y golpes de líquido. ¿Qué procedimiento de diagnóstico y medidas correctivas aplicaría?",
      opciones: [
        "Incrementar de inmediato la presión de condensación bajando la velocidad de los ventiladores del condensador y elevar la frecuencia del compresor al 100% para forzar la evaporación acelerada del líquido retenido en las tuberías.",
        "Añadir una carga adicional de refrigerante al circuito para elevar la presión de baja, en caso que parte del refrigerante haya fugado, y revisar el acumulador de succión, y abrir más la válvula termostática para que ingrese más refrigerante al evaporador y esto incremente su presión interna.",
        "Apagar exclusivamente las resistencias de deshielo del evaporador y vaciar todo el aceite del cárter del compresor, rellenándolo con un aceite de mayor viscosidad para amortiguar mecánicamente las vibraciones del golpe de líquido.",
        "Detener inmediatamente el compresor para evitar daños catastróficos en válvulas, pistones o tornillos por el golpe de líquido; Verificar el estado, fijación y aislamiento térmico del bulbo de la expansión (TEV) o la posición del control de la EEV para descartar pérdida de contacto térmico o sobrealimentación. Revisar niveles de refrigerante y aceite en visores de líquido del tanque recibidor y compresor. Medidas correctivas: Reajustar el sobrecalentamiento útil a un rango seguro (típicamente entre 5K y 7K), asegurar la correcta posición del bulbo a las 3 o 4 en la tubería horizontal de succión con aislamiento adecuado, verificar el funcionamiento de los ventiladores del evaporador o revisar si existe algún bloqueo en el flujo de aire del evaporador, verificar el acumulador de succión y corregir la calibración del elemento termostático antes de reiniciar el equipo.",
      ],
    },
    {
      id: 'p19', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "En su experiencia, ¿cuál sería el procedimiento técnico correcto para la puesta en marcha de un sistema de refrigeración y aceptación de las instalaciones?",
      opciones: [
        "1) Inspección de soportes, pendientes de tuberías, sentido de giro de motores, apriete de borneras y calibración de protecciones (HP, LP, OPD, válvulas de alivio). 2) Limpieza, prueba de estanqueidad y vacío: Barrido con nitrógeno seco, prueba de presión certificada (sin exceder la presión máxima admisible de diseño), vacío profundo (típicamente menor a 500 micrones en freones o según protocolo en amoníaco) y prueba de estanqueidad al vacío. 3) Carga y pre-arranque: Carga inicial controlada de refrigerante y aceite verificando niveles, y encendido previo de resistencias de cárter. 4) Arranque y estabilización: Puesta en marcha gradual monitoreando presiones de succión/descarga, sobrecalentamiento, subenfriamiento, amperajes y ausencia de vibraciones anómalas. 5) Aceptación: Verificación de temperatura de diseño de cámaras, ciclos de deshielo, entrega de protocolos firmados, planos as-built y capacitación operativa al cliente.",
        "1) vacío profundo (típicamente menor a 500 micrones en freones o según protocolo en amoníaco) y prueba de estanqueidad al vacío, 2) Barrido con nitrógeno seco, prueba de presión certificada (sin exceder la presión máxima admisible de diseño), Realizar la carga directa de refrigerante líquido por la válvula de servicio del tanque recibidor, 3) Puesta en marcha gradual de los compresores para apoyar mecánicamente al ingreso del refrigerante monitoreando presiones de succión/descarga, sobrecalentamiento, subenfriamiento todos los compresores. 4) Inspección de soportes, pendientes de tuberías, sentido de giro de motores, apriete de borneras y calibración de protecciones (HP, LP, OPD, válvulas de alivio)",
        "1) Ejecutar una prueba de presión neumática al sistema utilizando aire comprimido de taller en todo el circuito frigorífico, realizar vacío utilizando manómetros de refrigeración, cargar el refrigerante en fase vapor directo a la succión del compresor y tomar todos los parámetros de funcionamiento como presiones y amperajes.",
        "1) Torquear todas las borneras y conexiones eléctricas. Verificar la continuidad eléctrica de los motores de los ventiladores del condensador. 2) aplicar un vacío profundo de 1 hora con la bomba de vacío de 6cfm, cargar el aceite hasta que el visor este lleno. 3) Cargar refrigerante hasta que el visor superior del tanque recibidor este a ¾ de nivel. Verificar fugas con la presión disponible del refrigerante y hacer prueba de estanquidad por 1 día. 4) Hacer arranque del sistema verificando los parámetros de funcionamiento. Dar por aceptada la prueba si la cáma llega a la temperatura de setpoint.",
      ],
    },
    {
      id: 'p20', tipo: 'alternativa', nivel: "Avanzado", area: "Refrigeración", requerida: true,
      texto: "¿Cómo compararía técnica y económicamente dos alternativas de refrigeración industrial, considerando refrigerante, seguridad, eficiencia estacional, mantenimiento y costo de ciclo de vida?",
      opciones: [
        "Se debe priorizar el análisis del costo de inversión inicial (CAPEX) y la potencia nominal instalada en placa de los compresores, asumiendo que las diferencias en el COP estacional son marginales y no impactaran significativamente el OPEX . Las normativas de seguridad ambiental exigen idénticos requerimientos de ventilación forzada y sistemas de detección para cualquier tipo de refrigerante.",
        "La comparación debe realizarse mediante un riguroso análisis multicriterio y de Costo de Ciclo de Vida (LCC): Seguridad y Normativa: Evaluar la clasificación ASHRAE (toxicidad e inflamabilidad, ej. amoníaco B2L frente a HFO A2L), los límites de carga en espacios ocupados, y el impacto ambiental directo e indirecto (ODP y GWP). Eficiencia Estacional: Modelar el comportamiento del COP bajo el perfil térmico anual real de la planta (variación de la temperatura ambiente y cargas parciales con VFD), considerando los puntos de inflexión termodinámicos y los límites de relación de compresión. Mantenimiento y Confiabilidad: Analizar la disponibilidad de repuestos críticos, la compatibilidad y degradación del aceite frente al refrigerante, y la frecuencia de intervenciones mayores. Económico (LCC): Integrar el CAPEX completo (sala de máquinas, tuberías especiales, válvulas de alivio y seguridades) frente al OPEX proyectado (consumo energético anualizado y costos de mantenimiento a lo largo de la vida útil).",
        "Para capacidades bajas lo ideal es un sistema de freón y para altas demandas térmicas lo mejor es el amoniaco. La evaluación técnica se reduce a calcular el caudal másico requerido y el volumen de desplazamiento volumétrico del compresor a condiciones nominales de verano, debido a que en una planta pequeña los costos de operación no lograran ahorrar el costo inicial de un sistema de amoniaco.",
        "Se comparan basándose fundamentalmente en la miscibilidad del aceite con el refrigerante y su influencia directa sobre el coeficiente global de transferencia de calor en los evaporadores, asumiendo que el impacto financiero del consumo eléctrico del compresor representa menos del 5% del LCC total a lo largo de la operación.",
      ],
    },
  ],
}

export default encuesta
