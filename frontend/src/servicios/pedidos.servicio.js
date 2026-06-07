import api from './api.js'

// Crear un pedido nuevo (compra o reserva)
const crear = async (datos) => {
    const respuesta = await api.post('/pedidos', datos)
    return respuesta.data
}

// Ver mis pedidos (cliente)
const misPedidos = async () => {
    const respuesta = await api.get('/pedidos/mis')
    return respuesta.data
}

// Ver detalle de un pedido
const obtenerDetalle = async (id) => {
    const respuesta = await api.get(`/pedidos/${id}`)
    return respuesta.data
}

// Ver todos los pedidos (solo admin)
const obtenerTodos = async () => {
    const respuesta = await api.get('/pedidos')
    return respuesta.data
}

// Actualizar estado de un pedido (solo admin)
const actualizarEstado = async (id, estado) => {
    const respuesta = await api.patch(`/pedidos/${id}`, { estado })
    return respuesta.data
}

export default { crear, misPedidos, obtenerDetalle, obtenerTodos, actualizarEstado }