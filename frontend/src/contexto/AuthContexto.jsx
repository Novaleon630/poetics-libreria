import { createContext, useContext, useState, useEffect } from 'react'
import api from '../servicios/api.js'

// Creamos el contexto
const AuthContexto = createContext()

// Proveedor — envuelve toda la app y comparte el estado de autenticación
export const AuthProveedor = ({ children }) => {
    const [usuario, setUsuario] = useState(null)
    const [cargando, setCargando] = useState(true)

    // Al iniciar la app, verificamos si hay un usuario guardado en localStorage
    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuario')
        const token = localStorage.getItem('token')
        if (usuarioGuardado && token) {
            setUsuario(JSON.parse(usuarioGuardado))
        }
        setCargando(false)
    }, [])

    // Función de login — guarda el token y usuario en localStorage
    const login = async (email, password) => {
        const respuesta = await api.post('/auth/login', { email, password })
        const { token, usuario } = respuesta.data
        localStorage.setItem('token', token)
        localStorage.setItem('usuario', JSON.stringify(usuario))
        setUsuario(usuario)
        return respuesta.data
    }

    // Función de logout — limpia todo
    const logout = async () => {
        try {
            await api.post('/auth/logout')
        } catch (error) {
            console.error('Error al cerrar sesión', error)
        }
        localStorage.removeItem('token')
        localStorage.removeItem('usuario')
        setUsuario(null)
    }

    return (
        <AuthContexto.Provider value={{ usuario, login, logout, cargando }}>
            {children}
        </AuthContexto.Provider>
    )
}

// Hook personalizado para usar el contexto fácilmente
export const useAuth = () => useContext(AuthContexto)