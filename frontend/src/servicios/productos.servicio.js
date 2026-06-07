import api from './api.js'

const obtenerTodos = async () => {
    const respuesta = await api.get('/productos')
    return respuesta.data
}

const obtenerPorId = async (id) => {
    const respuesta = await api.get(`/productos/${id}`)
    return respuesta.data
}

const crear = async (datos) => {
    const respuesta = await api.post('/productos', datos)
    return respuesta.data
}

const actualizar = async (id, datos) => {
    const respuesta = await api.put(`/productos/${id}`, datos)
    return respuesta.data
}

const eliminar = async (id) => {
    const respuesta = await api.delete(`/productos/${id}`)
    return respuesta.data
}

export default { obtenerTodos, obtenerPorId, crear, actualizar, eliminar }