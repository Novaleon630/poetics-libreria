import axios from 'axios'

// Creamos una instancia de axios con la URL base del backend
const api = axios.create({
    baseURL: 'http://localhost:3001/api'
})

// Interceptor — antes de cada petición, agrega el token JWT automáticamente
// Así no tienes que ponerlo manualmente en cada llamada
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api