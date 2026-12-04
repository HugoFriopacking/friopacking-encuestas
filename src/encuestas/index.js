import contratistasSsoma from './junio/contratistas-ssoma.js'
import ssomaContratistas from './junio/ssoma-contratistas.js'
import contratistaSupervisores from './junio/contratistas-supervisores.js'
import contratistasFriopacking from './junio/contratistas-friopacking.js'
import contratistaSupervisoresJulio from './julio/contratistas-supervisores-julio.js'
import contratistasSsomaJulio from './julio/contratistas-ssoma-julio.js'
import lideresGrupoEmpresarial from './julio/lideres-grupo-empresarial.js'
import contratistasFriopackingJulio from './julio/contratistas-friopacking-julio.js'
import contratistaSupervisoresAgosto from './agosto/contratistas-supervisores-agosto.js'
import contratistasSsomaAgosto from './agosto/contratistas-ssoma-agosto.js'
import contratistasFriopackingAgosto from './agosto/contratistas-friopacking-agosto.js'
import ssomaContratistasAgosto from './agosto/ssoma-contratistas-agosto.js'
import usoLicenciasIa from './septiembre/uso-licencias-ia.js'
import contratistaSupervisoresSeptiembre from './septiembre/contratistas-supervisores-septiembre.js'
import contratistasSsomaSeptiembre from './septiembre/contratistas-ssoma-septiembre.js'
import contratistasFriopackingSeptiembre from './septiembre/contratistas-friopacking-septiembre.js'
import operacionesAreasSoporte from './septiembre/operaciones-areas-soporte.js'
import logisticaOperaciones from './septiembre/logistica-operaciones.js'
import capitalHumanoSeptiembre from './septiembre/capital-humano-septiembre.js'
import ingenieriaOperaciones from './septiembre/ingenieria-operaciones.js'
import despegaConIa from './octubre/despega-con-ia.js'
import capacitacionPresupuestos from './octubre/capacitacion-presupuestos.js'
import contratistasSsomaOctubre from './octubre/contratistas-ssoma-octubre.js'
import contratistasSupervisoresOctubre from './octubre/contratistas-supervisores-octubre.js'
import contratistasFriopackingOctubre from './octubre/contratistas-friopacking-octubre.js'
import ssomaOperaciones from './octubre/ssoma-operaciones.js'
import logisticaOperacionesCadena from './octubre/logistica-operaciones-cadena.js'
import ingenieriaOperacionesOctubre from './octubre/ingenieria-operaciones-octubre.js'
import comercialOperaciones from './octubre/comercial-operaciones.js'
import pmoFinanzas from './octubre/pmo-finanzas.js'
import logisticaFinanzas from './octubre/logistica-finanzas.js'
import grupoCapitalHumano from './octubre/grupo-capital-humano.js'
import operacionesAreasSoporteNoviembre from './noviembre/operaciones-areas-soporte-noviembre.js'
import contratistasSupervisoresNoviembre from './noviembre/contratistas-supervisores-noviembre.js'
import contratistasSsomaNoviembre from './noviembre/contratistas-ssoma-noviembre.js'
import contratistasFriopackingNoviembre from './noviembre/contratistas-friopacking-noviembre.js'
import ssomaOperacionesNoviembre from './noviembre/ssoma-operaciones-noviembre.js'
import logisticaOperacionesCadenaNoviembre from './noviembre/logistica-operaciones-cadena-noviembre.js'
import ingenieriaOperacionesNoviembre from './noviembre/ingenieria-operaciones-noviembre.js'
import comercialOperacionesNoviembre from './noviembre/comercial-operaciones-noviembre.js'
import climaIngenieriaNoviembre from './noviembre/clima-ingenieria-noviembre.js'
import grupoCapitalHumanoNoviembre from './noviembre/grupo-capital-humano-noviembre.js'
import tecnicaRefrigeracion from './noviembre/tecnica-refrigeracion.js'
import tecnicaCivil from './noviembre/tecnica-civil.js'
import tecnicaElectrica from './noviembre/tecnica-electrica.js'
import tecnicaPresupuestos from './diciembre/tecnica-presupuestos.js'
import tecnicaElectricaFundamentos from './diciembre/tecnica-electrica-fundamentos.js'

// Para activar/desactivar una encuesta cambia activa: true/false en su archivo
const encuestas = [
  contratistasSsoma,
  ssomaContratistas,
  contratistaSupervisores,
  contratistasFriopacking,
  contratistaSupervisoresJulio,
  contratistasSsomaJulio,
  lideresGrupoEmpresarial,
  contratistasFriopackingJulio,
  contratistaSupervisoresAgosto,
  contratistasSsomaAgosto,
  contratistasFriopackingAgosto,
  ssomaContratistasAgosto,
  usoLicenciasIa,
  contratistaSupervisoresSeptiembre,
  contratistasSsomaSeptiembre,
  contratistasFriopackingSeptiembre,
  operacionesAreasSoporte,
  logisticaOperaciones,
  capitalHumanoSeptiembre,
  ingenieriaOperaciones,
  despegaConIa,
  capacitacionPresupuestos,
  contratistasSsomaOctubre,
  contratistasSupervisoresOctubre,
  contratistasFriopackingOctubre,
  ssomaOperaciones,
  logisticaOperacionesCadena,
  ingenieriaOperacionesOctubre,
  comercialOperaciones,
  pmoFinanzas,
  logisticaFinanzas,
  grupoCapitalHumano,
  operacionesAreasSoporteNoviembre,
  contratistasSupervisoresNoviembre,
  contratistasSsomaNoviembre,
  contratistasFriopackingNoviembre,
  ssomaOperacionesNoviembre,
  logisticaOperacionesCadenaNoviembre,
  ingenieriaOperacionesNoviembre,
  comercialOperacionesNoviembre,
  climaIngenieriaNoviembre,
  grupoCapitalHumanoNoviembre,
  tecnicaRefrigeracion,
  tecnicaCivil,
  tecnicaElectrica,
  tecnicaPresupuestos,
  tecnicaElectricaFundamentos,
]

// Solo exporta las activas para mostrar en la home
export const encuestasActivas = encuestas.filter(e => e.activa)
export default encuestas
