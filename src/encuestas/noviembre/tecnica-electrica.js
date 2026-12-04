// Evaluación Técnica | Ingeniería Eléctrica en Plantas de Refrigeración. Diagnóstico técnico (20 preguntas de alternativas, niveles básico, intermedio y avanzado).
// La clave de respuestas NO está aquí: vive en la tabla examen_claves de Supabase (sin acceso público)
// y la calificación la hacen las funciones calificar_respuesta / resultados_examen.
// Contenido tomado de Evaluacion_Tecnica_Especialidades_Friopacking.html (Ingeniería).
const encuesta = {
  id: 'tecnica-electrica',
  titulo: "Evaluación Técnica | Ingeniería Eléctrica en Plantas de Refrigeración",
  descripcion: "Evaluación técnica del área de Ingeniería. Seleccione una sola alternativa por pregunta. En las preguntas de cálculo, desarrolle el procedimiento en una hoja aparte (fórmulas y criterios IEC / NEC). Al enviar verá su puntaje.",
  respondedor: 'interno',
  examen: true,
  fotoObra: true,
  activa: true,
  duracion: '45–60 min',
  mes: 'Noviembre',
  publicada: '2026-11-30T18:00',  // fecha en que se subió al portal (orden en la portada)
  preguntas: [
    { id: 'nombre', tipo: 'texto', texto: 'Apellidos y nombres', requerida: true },
    { id: 'cargo', tipo: 'texto', texto: 'Cargo / Área', requerida: true },

    { id: 's1', tipo: 'seccion', texto: "Nivel básico · Control, protecciones y conceptos base", icono: 'ingenieria' },
    {
      id: 'p1', tipo: 'alternativa', nivel: "Básico", area: "Control y protección", requerida: true,
      texto: "En un ciclo Pump-Down (recogida de gas), cuando el termostato abre su contacto al alcanzar la temperatura de consigna, ¿qué componente desenergiza finalmente la bobina del contactor del compresor?",
      opciones: [
        "El propio termostato, que corta en el mismo instante la bobina del contactor del compresor y la bobina de la válvula solenoide de líquido.",
        "El presostato de alta (HP), que abre su contacto porque la presión de descarga sube al cerrarse la válvula solenoide de línea de líquido.",
        "El presostato de baja (LP): cerrada la solenoide de líquido, el compresor vacía el evaporador y al caer la succión el LP abre la bobina.",
        "El temporizador de deshielo, que tras un tiempo fijo posterior a la apertura del termostato corta la bobina del contactor y detiene el compresor.",
      ],
    },
    {
      id: 'p2', tipo: 'alternativa', nivel: "Básico", area: "Control y protección", requerida: true,
      texto: "¿Cuál es la función de la resistencia de cárter y cómo debe enclavarse respecto al contactor del compresor?",
      opciones: [
        "Evitar que el refrigerante migre y se condense en el aceite del cárter; se alimenta por un contacto auxiliar NC del contactor, así solo actúa con el compresor detenido.",
        "Precalentar el gas de succión antes de que ingrese al compresor; se alimenta por un contacto auxiliar NA del contactor, de modo que solo se energiza mientras el compresor está en marcha.",
        "Evitar el congelamiento de la línea de descarga durante el deshielo; se alimenta directamente desde la salida del relé térmico y permanece energizada de forma continua.",
        "Elevar la presión de aceite durante el arranque; se conecta en serie con la bobina del contactor del compresor para que ambos se energicen y desenergicen al mismo tiempo.",
      ],
    },
    {
      id: 'p3', tipo: 'alternativa', nivel: "Básico", area: "Control y protección", requerida: true,
      texto: "Según IEC 60947-4-1, ¿qué categoría de empleo corresponde al contactor que maniobra las resistencias de deshielo?",
      opciones: [
        "AC-3, porque las resistencias tienen una corriente de conexión hasta 8 veces su nominal, igual que un motor de jaula de ardilla.",
        "AC-1, porque son cargas resistivas (cos φ ≈ 1) sin corriente de arranque significativa; el contactor se elige por su corriente térmica AC-1.",
        "AC-4, porque las resistencias se conectan y desconectan muchas veces por hora durante cada ciclo de deshielo programado.",
        "AC-15, porque el circuito de resistencias se considera un circuito de mando alimentado desde el transformador del tablero.",
      ],
    },
    {
      id: 'p4', tipo: 'alternativa', nivel: "Básico", area: "Control y protección", requerida: true,
      texto: "¿Con qué criterio se selecciona el contactor de un compresor semihermético de freón con arranques frecuentes, y por qué un contactor subdimensionado termina con los contactos soldados?",
      opciones: [
        "AC-1 por la corriente RLA; los contactos se sueldan porque la corriente de operación del compresor es mayor que la de una resistencia equivalente.",
        "AC-4 por la corriente LRA; los contactos se sueldan porque el compresor siempre trabaja en régimen de frenado por contracorriente.",
        "AC-3 por la RLA dividida entre 1,25; los contactos se sueldan porque el relé térmico no actúa a tiempo durante la operación normal.",
        "AC-3 según la MCC: al cerrar sobre la LRA (5 a 8 × In), el rebote genera arcos que sueldan contactos de calibre insuficiente.",
      ],
    },
    {
      id: 'p5', tipo: 'alternativa', nivel: "Básico", area: "Cálculo de cargas", requerida: true,
      texto: "Dos motores de ventilador de evaporador, cada uno trifásico de 1 kW, 440 VAC, cos φ = 0,82 y η = 85 %. ¿Cuál es la corriente nominal de cada motor y la del conjunto?",
      opciones: [
        "1,31 A por motor; 2,62 A el conjunto.",
        "1,88 A por motor; 3,77 A el conjunto.",
        "3,26 A por motor; 6,52 A el conjunto.",
        "2,27 A por motor; 4,54 A el conjunto.",
      ],
    },
    {
      id: 'p6', tipo: 'alternativa', nivel: "Básico", area: "Arranque y variadores", requerida: true,
      texto: "Un compresor semihermético R-404A opera con condensación constante. Si la temperatura de evaporación sube de −25 °C a −5 °C, ¿qué ocurre con su corriente y potencia absorbida?",
      opciones: [
        "Aumentan: al subir la succión crece la densidad del vapor aspirado y el caudal másico, y con él la potencia y la corriente, aunque baje la relación de compresión.",
        "Disminuyen: al bajar la relación de compresión el compresor realiza menos trabajo por kilogramo, por lo que la corriente y la potencia absorbida caen de forma proporcional.",
        "No cambian: la corriente de un compresor semihermético depende solo de la tensión y la frecuencia de la red de alimentación, no de las presiones de evaporación ni de condensación.",
        "Disminuye la corriente pero aumenta la potencia: el motor gira más rápido con menor carga y el factor de potencia se eleva hasta valores cercanos a la unidad.",
      ],
    },
    {
      id: 'p7', tipo: 'alternativa', nivel: "Básico", area: "Control y protección", requerida: true,
      texto: "Un compresor tiene un presostato diferencial de aceite electrónico (ej. Kriwan INT250 o Alco FD113). Si transcurre el retardo (90 a 120 s) sin presión diferencial suficiente, ¿qué ocurre?",
      opciones: [
        "El presostato reduce la velocidad del compresor a la mitad hasta que la presión de aceite se recupera, sin abrir el circuito de mando.",
        "El presostato activa solo una alarma visual; el compresor sigue operando y el rearme se produce solo cuando la presión se normaliza.",
        "Abre la cadena de seguridad, el compresor se detiene y queda bloqueado; el rearme es manual, para obligar a revisar y corregir la causa.",
        "El presostato energiza la resistencia de cárter y reinicia el temporizador, repitiendo el ciclo de arranque hasta tres veces de forma automática.",
      ],
    },

    { id: 's2', tipo: 'seccion', texto: "Nivel intermedio · Cálculo de cargas, simultaneidad y selección de protecciones", icono: 'ingenieria' },
    {
      id: 'p8', tipo: 'alternativa', nivel: "Intermedio", area: "Arranque y variadores", requerida: true,
      texto: "Para estimar la corriente real de un compresor en un punto de trabajo y ajustar las protecciones sin disparos en falso, ¿qué información del fabricante se debe consultar?",
      opciones: [
        "Solo la corriente nominal de la placa del motor (RLA). Las condiciones del ciclo no afectan la corriente, así que el relé térmico se ajusta al 125 % de ese valor.",
        "La capacidad frigorífica nominal en kW. La corriente se obtiene dividiendo esa capacidad entre la tensión de red, sin necesidad de revisar las presiones de trabajo.",
        "El diagrama presión-entalpía del refrigerante. Con él se calcula el trabajo de compresión y se deduce el ajuste de protecciones, sin recurrir a datos del fabricante.",
        "Los polinomios de rendimiento (corriente y potencia según Te y Tc) dentro de la envolvente, y ajustar las protecciones con referencia a la MCC/RLA.",
      ],
    },
    {
      id: 'p9', tipo: 'alternativa', nivel: "Intermedio", area: "Cálculo de cargas", requerida: true,
      texto: "Un evaporador tiene 9 resistencias monofásicas de 220 VAC / 1 500 W y se alimentará desde una red de 440 VAC 3F + PE. Ninguna resistencia debe superar su tensión nominal y la carga debe quedar balanceada. ¿Qué afirmación es correcta?",
      opciones: [
        "Triángulo con 3 en serie por rama: cada una queda a ≈147 V (bajo su nominal de 220 V), la carga queda balanceada y el banco entrega ≈6 kW en vez de 13,5 kW.",
        "Estrella con 3 resistencias en paralelo por fase: como 440/√3 = 220 V, cada resistencia trabaja a su tensión nominal con balance perfecto y el banco entrega 13,5 kW.",
        "Triángulo con 3 resistencias en paralelo por rama: cada una recibe 440 V y entrega su potencia nominal de 1 500 W, con balance perfecto entre las tres fases.",
        "Estrella con 3 resistencias en serie por fase: la tensión de fase se reparte entre las tres y cada resistencia queda exactamente a 220 V con balance perfecto.",
      ],
    },
    {
      id: 'p10', tipo: 'alternativa', nivel: "Intermedio", area: "Cálculo de cargas", requerida: true,
      texto: "Para el arreglo correcto de la pregunta anterior (triángulo, 3 resistencias de 220 V / 1 500 W en serie por rama, red de 440 V), ¿cuál es la corriente de línea y la potencia total del banco?",
      opciones: [
        "I_L ≈ 17,7 A y P ≈ 13,5 kW",
        "I_L ≈ 4,5 A y P ≈ 3,5 kW",
        "I_L ≈ 7,9 A y P ≈ 6,0 kW",
        "I_L ≈ 23,6 A y P ≈ 18,0 kW",
      ],
    },
    {
      id: 'p11', tipo: 'alternativa', nivel: "Intermedio", area: "Cálculo de cargas", requerida: true,
      texto: "Unidad condensadora con deshielo eléctrico: compresor 28 A; ventiladores de condensador 2 × 2,5 A; ventiladores de evaporador 3 × 1,8 A; resistencias de deshielo 24 A. ¿Cuál es la corriente máxima simultánea y el factor de simultaneidad?",
      opciones: [
        "62,4 A y FS = 1,00: todas las cargas pueden coincidir, así que el alimentador se dimensiona con la suma completa.",
        "38,4 A y FS ≈ 0,62: en deshielo paran compresor y ventiladores, así que las resistencias (24 A) no coinciden con la refrigeración.",
        "52,4 A y FS ≈ 0,84: durante el deshielo siguen operando el compresor y las resistencias, y solo se apagan los ventiladores del evaporador.",
        "24,0 A y FS ≈ 0,38: la mayor carga de la instalación son las resistencias, y por eso definen la corriente del alimentador principal.",
      ],
    },
    {
      id: 'p12', tipo: 'alternativa', nivel: "Intermedio", area: "Cálculo de cargas", requerida: true,
      texto: "El mismo equipo (compresor 28 A, ventiladores de condensador 5 A en total, ventiladores de evaporador 5,4 A en total) pasa a deshielo por gas caliente, con una solenoide de 0,3 A y una resistencia de drenaje de 2 A que solo operan durante el deshielo. ¿Cuál es la corriente máxima simultánea y el factor de simultaneidad?",
      opciones: [
        "30,3 A y FS ≈ 0,74: la corriente máxima ocurre en el deshielo, cuando operan el compresor, la solenoide y la resistencia de drenaje.",
        "40,7 A y FS = 1,00: todas las cargas operan simultáneamente, porque con gas caliente el compresor y los ventiladores no se detienen nunca.",
        "7,7 A y FS ≈ 0,19: durante el deshielo por gas caliente el compresor se detiene y solo operan la solenoide y la resistencia de drenaje.",
        "38,4 A y FS ≈ 0,94: el compresor sigue en marcha en el deshielo y paran los ventiladores del evaporador; el máximo es la refrigeración.",
      ],
    },
    {
      id: 'p13', tipo: 'alternativa', nivel: "Intermedio", area: "Control y protección", requerida: true,
      texto: "Se deben proteger los dos ventiladores de 1 kW (1,88 A c/u, 440 VAC) que comparten un mismo contactor. ¿Cuál es la selección correcta con relés térmicos Siemens SIRIUS 3RU21?",
      opciones: [
        "Dos relés 3RU2116-1BB0 (1,4–2,0 A), uno por motor, ajustados a ≈1,9 A: un relé ajustado al total no detecta el bloqueo de un solo motor.",
        "Un relé 3RU2116-1EB0 (2,8–4,0 A) ajustado a 3,8 A para ambos motores, porque al compartir el mismo contactor la norma acepta proteger el grupo en conjunto.",
        "Un relé 3RU2116-1FB0 (3,5–5,0 A) ajustado a 4,7 A, porque el relé térmico siempre debe ajustarse al 125 % de la corriente total para evitar disparos en el arranque.",
        "Dos relés 3RU2116-1EB0 (2,8–4,0 A), uno por motor, ajustados a 3,8 A, porque cada relé debe ajustarse a la corriente total del contactor que comparten.",
      ],
    },
    {
      id: 'p14', tipo: 'alternativa', nivel: "Intermedio", area: "Arranque y variadores", requerida: true,
      texto: "Un compresor de 96 A (440 VAC) tiene arranque Part-Winding con devanados de 33 % y 66 %. ¿Cuál es la corriente de cada rama y el ajuste de los guardamotores QM1 y QM2?",
      opciones: [
        "Ambas ramas llevan 96 A; QM1 y QM2 se ajustan a 96 A, porque cada devanado debe soportar la corriente total del motor durante la marcha.",
        "Ambas ramas llevan 48 A; QM1 y QM2 se ajustan a 48 A, porque el Part-Winding siempre reparte la corriente en partes iguales entre devanados.",
        "Rama 1 ≈ 31,7 A y rama 2 ≈ 63,4 A (33 % y 66 % de 96 A); cada guardamotor se ajusta a la corriente de su devanado (QM1 ≈ 32 A, QM2 ≈ 63 A).",
        "Rama 1 ≈ 39,6 A y rama 2 ≈ 79,2 A; los guardamotores se ajustan al 125 % de la corriente de cada rama para soportar el arranque.",
      ],
    },

    { id: 's3', tipo: 'seccion', texto: "Nivel avanzado · Alimentadores, arranque Part-Winding y variadores de frecuencia", icono: 'ingenieria' },
    {
      id: 'p15', tipo: 'alternativa', nivel: "Avanzado", area: "Arranque y variadores", requerida: true,
      texto: "En el circuito de fuerza de un arranque Part-Winding (KM1, KM2, QM1, QM2; bornes 1-2-3 y 7-8-9), ¿cuál es el conexionado correcto?",
      opciones: [
        "QM1→KM1 a bornes 1-2-3 y QM2→KM2 a bornes 7-8-9 con dos fases invertidas en KM2, para compensar el desfase magnético del segundo devanado.",
        "QM1→KM1 a bornes 1-2-3 y QM2→KM2 a bornes 7-8-9 con igual secuencia de fases (L1→1 y 7, L2→2 y 8, L3→3 y 9); KM2 entra ≈1 s después de KM1.",
        "KM1 alimenta los bornes 1-2-3 y KM2 cortocircuita los bornes 7-8-9 entre sí, formando una estrella que se abre al terminar el arranque, como en un estrella-triángulo.",
        "QM1→KM1 y QM2→KM2 alimentan ambos devanados a la vez, y un temporizador desconecta el primer devanado una vez que el motor alcanza su velocidad nominal.",
      ],
    },
    {
      id: 'p16', tipo: 'alternativa', nivel: "Avanzado", area: "Cálculo de cargas", requerida: true,
      texto: "Para el equipo con deshielo eléctrico de la pregunta 11 (motores: compresor 28 A, ventiladores 5 A + 5,4 A; resistencias 24 A, no coincidentes), ¿cuál es la corriente de diseño del alimentador según el criterio NEC 430.24 (125 % del motor mayor + resto de cargas simultáneas)?",
      opciones: [
        "62,4 A, sumando todas las cargas conectadas sin descontar las que no coinciden.",
        "38,4 A, porque la corriente de diseño es simplemente la máxima simultánea sin factores.",
        "78,0 A, aplicando 125 % sobre la suma total de todas las cargas del equipo.",
        "45,4 A: 1,25 × 28 + 5 + 5,4, mayor que el deshielo (1,25 × 24 = 30 A).",
      ],
    },
    {
      id: 'p17', tipo: 'alternativa', nivel: "Avanzado", area: "Arranque y variadores", requerida: true,
      texto: "¿Cuáles son tres consideraciones críticas al instalar un VFD para modular un compresor semihermético entre 30 y 60 Hz?",
      opciones: [
        "Limitar la frecuencia mínima y máxima según el fabricante (lubricación y enfriamiento), usar filtro dV/dt y cable apantallado si la distancia lo exige, y mantener activa la protección PTC.",
        "Retirar la protección PTC del motor porque el VFD ya protege por sobrecorriente, eliminar la resistencia de cárter porque el variador calienta el devanado, y programar la frecuencia mínima en 5 Hz.",
        "Instalar un contactor entre el VFD y el motor que abra bajo carga en cada parada, configurar el arranque directo a 60 Hz sin rampa, y conectar el blindaje del cable a tierra solo en el lado del motor.",
        "Programar control vectorial sin encoder con frecuencia mínima de 10 Hz, desactivar el presostato de aceite porque el VFD regula el par, y usar cable sin apantallar para reducir costos.",
      ],
    },
    {
      id: 'p18', tipo: 'alternativa', nivel: "Avanzado", area: "Arranque y variadores", requerida: true,
      texto: "Un compresor de pistón accionado por VFD baja de 60 Hz a 30 Hz con las mismas presiones de succión y descarga. ¿Cómo se comportan el par, la corriente y la potencia?",
      opciones: [
        "Es una carga de par cuadrático: a 30 Hz el par cae a la cuarta parte, la corriente baja a la mitad y la potencia cae a la octava parte, como en un ventilador.",
        "El par y la potencia se mantienen constantes; solo baja la corriente, porque el VFD compensa la menor velocidad aumentando la tensión aplicada al motor.",
        "Carga de par casi constante: la corriente se mantiene, la potencia baja en proporción a la velocidad y el motor se enfría menos (de ahí la frecuencia mínima).",
        "El par se duplica para mantener el caudal másico, por lo que la corriente aumenta al doble y el VFD debe sobredimensionarse al 200 % de la corriente nominal.",
      ],
    },
    {
      id: 'p19', tipo: 'alternativa', nivel: "Avanzado", area: "Cálculo de cargas", requerida: true,
      texto: "Si un técnico conecta las 9 resistencias de 220 V / 1 500 W en estrella, con 3 en paralelo por fase, en la red de 440 V, ¿qué tensión y potencia tendrá cada resistencia y cuál es la consecuencia?",
      opciones: [
        "220 V y 1 500 W por resistencia, con I_L ≈ 17,7 A: es la conexión ideal, porque la tensión de fase coincide con la nominal de la resistencia.",
        "≈254 V y ≈2 000 W por resistencia (+33 %), 18 kW en total con I_L ≈ 23,6 A: es una sobrecarga térmica que acorta la vida útil de las resistencias.",
        "≈147 V y ≈667 W por resistencia, 6 kW en total con I_L ≈ 7,9 A: subcarga que alarga los deshielos, aunque sin riesgo para las resistencias.",
        "440 V y ≈6 000 W por resistencia, 54 kW en total con I_L ≈ 71 A: actúa de inmediato la protección del circuito por cortocircuito.",
      ],
    },
    {
      id: 'p20', tipo: 'alternativa', nivel: "Avanzado", area: "Arranque y variadores", requerida: true,
      texto: "En un arranque Part-Winding, ¿por qué el retardo entre la entrada de KM1 y KM2 debe ser corto (≈0,5 a 1 s)?",
      opciones: [
        "Porque el retardo solo sirve para que el relé térmico se rearme; si es largo el motor arranca en vacío y pierde el sentido de giro al entrar KM2.",
        "Porque KM2 debe entrar antes de que el aceite llegue al cárter; si el retardo es largo se produce golpe de líquido sin relación con el motor.",
        "Porque el primer devanado tiene mayor sección y conduce menos corriente; un retardo largo solo reduce la eficiencia sin riesgo para el motor.",
        "Porque con un solo devanado el par no basta para acelerar y la corriente es alta; si se prolonga, el devanado se sobrecalienta y disparan las protecciones.",
      ],
    },
  ],
}

export default encuesta
