import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexto/AuthContexto.jsx'
import { Spinner } from 'react-bootstrap'

// soloAdmin = true significa que solo admins pueden entrar
function RutaProtegida({ children, soloAdmin = false }) {
    const { usuario, cargando } = useAuth()

    // Mientras verifica si hay sesión activa, mostramos un spinner
    if (cargando) {
        return (
            <div className="d-flex justify-content-center align-items-center"
                style={{ minHeight: '60vh' }}>
                <Spinner animation="border" style={{ color: '#4361ee' }} />
            </div>
        )
    }

    // Si no hay usuario, redirige al login
    if (!usuario) {
        return <Navigate to="/login" replace />
    }

    // Si la ruta es solo para admin y el usuario no lo es
    if (soloAdmin && usuario.rol !== 'admin') {
        return <Navigate to="/" replace />
    }

    // Si todo está bien, muestra el contenido
    return children
}

export default RutaProtegida