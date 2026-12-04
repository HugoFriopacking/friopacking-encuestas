// Evaluación Técnica | Eléctrica – Fundamentos. 15 preguntas de alternativas (5 básicas, 5 intermedias, 5 avanzadas),
// de menor nivel que "Ingeniería Eléctrica en Plantas de Refrigeración": conceptos, protecciones, medición y motores.
// La clave de respuestas NO está aquí: vive en la tabla examen_claves de Supabase (sin acceso público)
// y la calificación la hacen las funciones calificar_respuesta / resultados_examen.
const encuesta = {
  id: 'tecnica-electrica-fundamentos',
  titulo: 'Evaluación Técnica | Eléctrica – Fundamentos',
  descripcion: 'Evaluación técnica del área de Ingeniería sobre electricidad aplicada a plantas de refrigeración: conceptos, protecciones, medición y motores. Seleccione una sola alternativa por pregunta; en las de cálculo puede usar calculadora. Al enviar verá su puntaje.',
  respondedor: 'interno',
  examen: true,
  fotoObra: true,
  activa: true,
  duracion: '25–35 min',
  mes: 'Diciembre',
  publicada: '2026-12-04T18:00',  // fecha en que se subió al portal (orden en la portada)
  preguntas: [
    { id: 'nombre', tipo: 'texto', texto: 'Apellidos y nombres', requerida: true },
    { id: 'cargo', tipo: 'texto', texto: 'Cargo / Área', requerida: true },

    { id: 's1', tipo: 'seccion', texto: 'Nivel básico · Conceptos, seguridad y medición', icono: 'ingenieria' },
    {
      id: 'p1', tipo: 'alternativa', nivel: 'Básico', area: 'Conceptos y cálculo', requerida: true,
      texto: 'Una resistencia de deshielo monofásica de 1 100 W trabaja a 220 V. ¿Qué corriente consume aproximadamente?',
      opciones: [
        '0,2 A',
        '5,0 A',
        '2,5 A',
        '10,0 A',
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: 'Básico', area: 'Protecciones', requerida: true,
      texto: '¿Qué función cumple el relé térmico (relé de sobrecarga) en el arranque de un motor?',
      opciones: [
        'Protege al motor contra sobrecargas sostenidas, es decir, corrientes algo mayores a la nominal durante un tiempo prolongado.',
        'Protege la instalación contra cortocircuitos, cortando la corriente en milisegundos cuando ocurre una falla entre fases.',
        'Protege a las personas contra contactos indirectos, detectando fugas de corriente a tierra en la carcasa del motor.',
        'Mantiene energizada la bobina del contactor después de soltar el pulsador de marcha, actuando como enclavamiento del circuito.',
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: 'Básico', area: 'Conceptos y cálculo', requerida: true,
      texto: 'En una red trifásica de 380 V con neutro (conexión en estrella), ¿qué tensión hay aproximadamente entre una fase y el neutro?',
      opciones: [
        '380 V',
        '127 V',
        '220 V',
        '660 V',
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: 'Básico', area: 'Seguridad e instalación', requerida: true,
      texto: '¿Cuál es la función principal de conectar a tierra las carcasas de compresores y tableros?',
      opciones: [
        'Mejorar el factor de potencia de la instalación y reducir el consumo de energía reactiva de los motores.',
        'Aumentar la tensión disponible en los bornes del motor cuando la red está cargada en las horas punta.',
        'Servir como retorno de la corriente de trabajo del motor cuando el neutro de la red está desconectado.',
        'Derivar a tierra la corriente de falla para que actúe la protección y evitar descargas a las personas.',
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: 'Básico', area: 'Medición y mantenimiento', requerida: true,
      texto: '¿Qué instrumento permite medir la corriente de un motor en funcionamiento sin desconectar sus cables?',
      opciones: [
        'Megóhmetro (megger)',
        'Pinza amperimétrica',
        'Multímetro en escala de ohmios',
        'Secuencímetro de fases',
      ],
    },

    { id: 's2', tipo: 'seccion', texto: 'Nivel intermedio · Motores, protecciones e instalación', icono: 'ingenieria' },
    {
      id: 'p6', tipo: 'alternativa', nivel: 'Intermedio', area: 'Motores y arranque', requerida: true,
      texto: 'Después de instalar un ventilador trifásico se observa que gira en sentido contrario. ¿Cómo se corrige?',
      opciones: [
        'Intercambiando dos de las tres fases de alimentación en los bornes del motor o en la salida del contactor.',
        'Intercambiando la fase y el neutro en el tablero, ya que el sentido de giro depende de la polaridad.',
        'Rotando las tres fases a la vez (L1 pasa a L2, L2 a L3 y L3 a L1) en los bornes del motor.',
        'Cambiando la conexión del motor de estrella a triángulo, lo que invierte el sentido del campo magnético giratorio.',
      ],
    },
    {
      id: 'p7', tipo: 'alternativa', nivel: 'Intermedio', area: 'Medición y mantenimiento', requerida: true,
      texto: 'En el mantenimiento de un compresor, ¿para qué se usa el megóhmetro (megger)?',
      opciones: [
        'Para medir la corriente de arranque del motor y compararla con la corriente de rotor bloqueado (LRA) de placa.',
        'Para verificar la secuencia de fases de la red antes de conectar el compresor y evitar que gire al revés.',
        'Para medir la tensión entre fases en los bornes del motor mientras el compresor arranca con carga.',
        'Para medir la resistencia de aislamiento de los devanados respecto a tierra y detectar humedad o daños.',
      ],
    },
    {
      id: 'p8', tipo: 'alternativa', nivel: 'Intermedio', area: 'Conceptos y cálculo', requerida: true,
      texto: 'Un motor trifásico de 3 kW, 380 V, cos φ = 0,85 y eficiencia de 90 % trabaja a plena carga. ¿Cuál es su corriente aproximada?',
      opciones: [
        '4,6 A',
        '5,4 A',
        '6,0 A',
        '10,3 A',
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: 'Intermedio', area: 'Protecciones', requerida: true,
      texto: '¿Qué diferencia a un interruptor termomagnético de curva D de uno de curva C?',
      opciones: [
        'La curva D dispara por sobrecarga más rápido que la C, por lo que protege mejor a motores pequeños de baja potencia.',
        'La curva D tolera picos mayores (disparo magnético entre 10 y 20 veces In), útil en cargas con alta corriente de arranque.',
        'La curva D se usa solo en circuitos de corriente continua, mientras que la curva C es exclusiva para circuitos de corriente alterna.',
        'La curva D incluye protección diferencial contra fugas a tierra, que la curva C no tiene, por eso se exige en tableros.',
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: 'Intermedio', area: 'Seguridad e instalación', requerida: true,
      texto: '¿Por qué se debe limitar la caída de tensión en el cable que alimenta a un compresor?',
      opciones: [
        'Porque con tensión baja en sus bornes el motor toma más corriente, se calienta más y puede tener problemas para arrancar.',
        'Porque una caída de tensión alta aumenta la velocidad del motor y eleva la presión de descarga del compresor.',
        'Porque la caída de tensión invierte el sentido de giro del motor cuando el cable supera cierta longitud.',
        'Porque la caída de tensión solo afecta al alumbrado del tablero y no al motor, aunque genera reclamos frecuentes del cliente.',
      ],
    },

    { id: 's3', tipo: 'seccion', texto: 'Nivel avanzado · Arranque, eficiencia y coordinación', icono: 'ingenieria' },
    {
      id: 'p11', tipo: 'alternativa', nivel: 'Avanzado', area: 'Motores y arranque', requerida: true,
      texto: 'En un arranque estrella-triángulo, ¿qué ocurre con la corriente y el par de arranque respecto a un arranque directo?',
      opciones: [
        'La corriente baja a la mitad y el par se mantiene igual, por eso es ideal para arrancar compresores con carga plena.',
        'La corriente y el par aumentan al doble durante unos segundos, lo que acelera el compresor y acorta el arranque.',
        'La corriente de línea y el par se reducen aproximadamente a un tercio, por eso conviene arrancar con poca carga.',
        'La corriente se reduce a un tercio, pero el par aumenta al triple porque los devanados quedan conectados en serie.',
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: 'Avanzado', area: 'Motores y arranque', requerida: true,
      texto: '¿Qué beneficio principal tiene accionar los ventiladores de un condensador con un variador de frecuencia?',
      opciones: [
        'Permite que los ventiladores giren siempre a la máxima velocidad, sin importar la temperatura exterior ni la carga.',
        'Elimina la necesidad de protecciones térmicas y de puesta a tierra en los motores de los ventiladores.',
        'Convierte los motores trifásicos en monofásicos, lo que reduce la sección de los cables de alimentación.',
        'Ajusta la velocidad a la demanda: controla la presión de condensación y ahorra energía a carga parcial.',
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: 'Avanzado', area: 'Seguridad e instalación', requerida: true,
      texto: 'Una planta tiene un factor de potencia de 0,75 por la cantidad de motores. ¿Qué medida lo mejora y qué se logra?',
      opciones: [
        'Instalar más motores de mayor potencia, lo que eleva el factor de potencia y reduce la factura eléctrica.',
        'Instalar un banco de condensadores: baja la energía reactiva y la corriente, y se evitan recargos por reactiva.',
        'Aumentar la sección de todos los cables, porque el factor de potencia depende solo de la caída de tensión.',
        'Cambiar los interruptores termomagnéticos por fusibles, que compensan la energía reactiva de los motores.',
      ],
    },
    {
      id: 'p14', tipo: 'alternativa', nivel: 'Avanzado', area: 'Motores y arranque', requerida: true,
      texto: '¿Qué efecto tiene un desbalance de tensión entre fases en el motor de un compresor?',
      opciones: [
        'Un desbalance de tensión pequeño produce un desbalance de corriente varias veces mayor, que sobrecalienta el devanado.',
        'No tiene ningún efecto, porque el motor trifásico compensa automáticamente cualquier diferencia de tensión entre sus fases.',
        'Solo reduce la velocidad del motor en proporción al desbalance, sin aumentar la corriente ni la temperatura.',
        'Mejora el arranque del motor, ya que la fase con más tensión entrega más par durante los primeros segundos.',
      ],
    },
    {
      id: 'p15', tipo: 'alternativa', nivel: 'Avanzado', area: 'Protecciones', requerida: true,
      texto: '¿Qué significa que las protecciones de un tablero eléctrico estén coordinadas de forma selectiva?',
      opciones: [
        'Que todas las protecciones disparan al mismo tiempo ante cualquier falla, para cortar la energía de toda la planta.',
        'Que cada interruptor protege solo contra un tipo de falla: unos contra sobrecarga y otros solo contra cortocircuito.',
        'Que ante una falla dispara solo la protección más cercana a ella, sin que se abra el interruptor general aguas arriba.',
        'Que las protecciones se eligen todas del mismo calibre para facilitar el reemplazo y el stock de repuestos.',
      ],
    },
  ],
}

export default encuesta
