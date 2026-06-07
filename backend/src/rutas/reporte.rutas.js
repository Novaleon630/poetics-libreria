import { Router }          from 'express'
import ReporteControlador  from '../controladores/reporte.controlador.js'
import jwtConfig           from '../configuracion/jwt.js'

const enrutador = Router()

// GET /api/reporte/pedidos → genera y descarga el PDF
// Solo accesible para administradores
enrutador.get(
    '/pedidos',
    jwtConfig.verificarToken,
    jwtConfig.soloAdmin,
    ReporteControlador.generarReportePedidos
)

export default enrutador