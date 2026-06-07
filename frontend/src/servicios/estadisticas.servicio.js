import api from './api.js'

// Obtener todos los pedidos para calcular estadísticas
const obtenerEstadisticas = async () => {
    const [resPedidos, resProductos] = await Promise.all([
        api.get('/pedidos'),
        api.get('/productos')
    ])
    return {
        pedidos:   resPedidos.data.datos,
        productos: resProductos.data.datos
    }
}

export default { obtenerEstadisticas }