// frontend/src/componentes/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom'
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap'
import { FaShoppingCart, FaUser, FaSignOutAlt, FaBook, FaTachometerAlt, FaStore } from 'react-icons/fa'
import { useAuth } from '../contexto/AuthContexto.jsx'

function BarraNavegacion() {
    const { usuario, logout } = useAuth()
    const navegar = useNavigate()

    const manejarLogout = async () => {
        await logout()
        navegar('/')
    }

    // Obtener cantidad de items en el carrito
    const obtenerCantidadCarrito = () => {
        const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
        return carrito.reduce((total, item) => total + item.cantidad, 0)
    }

    const cantidadCarrito = obtenerCantidadCarrito()

    return (
        <Navbar
            expand="lg"
            sticky="top"
            style={{
                background: 'linear-gradient(135deg, #001be3 0%, #3a0ca3 100%)',
                minHeight: '70px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease'
            }}
        >
            <Container>
                {/* Logo y nombre con efecto hover */}
                <Navbar.Brand 
                    as={Link} 
                    to="/" 
                    className="d-flex align-items-center gap-2"
                    style={{
                        transition: 'transform 0.2s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <img
                        src="/imagenes/logo.png"
                        alt="POETICS"
                        height="45"
                        style={{ 
                            borderRadius: '12px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                        }}
                    />
                    <span className="fw-bold fs-4 text-white" style={{ letterSpacing: '1px' }}>
                        POETICS
                    </span>
                </Navbar.Brand>

                <Navbar.Toggle 
                    aria-controls="menu-principal"
                    style={{ backgroundColor: 'rgba(255,255,255,0.2)', border: 'none' }}
                />

                <Navbar.Collapse id="menu-principal">
                    <Nav className="mx-auto">
                        <Nav.Link 
                            as={Link} 
                            to="/" 
                            className="text-white fw-semibold px-3"
                            style={{
                                transition: 'all 0.2s',
                                borderRadius: '8px'
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <FaStore className="me-1" />
                            Inicio
                        </Nav.Link>
                        <Nav.Link 
                            as={Link} 
                            to="/productos" 
                            className="text-white fw-semibold px-3"
                            style={{
                                transition: 'all 0.2s',
                                borderRadius: '8px'
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <FaBook className="me-1" />
                            Productos
                        </Nav.Link>
                        {usuario && (
                            <Nav.Link 
                                as={Link} 
                                to="/carrito" 
                                className="text-white fw-semibold px-3 position-relative"
                                style={{
                                    transition: 'all 0.2s',
                                    borderRadius: '8px'
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                <FaShoppingCart className="me-1" />
                                Carrito
                                {cantidadCarrito > 0 && (
                                    <Badge 
                                        pill 
                                        bg="danger"
                                        style={{
                                            position: 'absolute',
                                            top: '-5px',
                                            right: '-10px',
                                            fontSize: '10px',
                                            padding: '3px 6px'
                                        }}
                                    >
                                        {cantidadCarrito}
                                    </Badge>
                                )}
                            </Nav.Link>
                        )}
                        {usuario?.rol === 'admin' && (
                            <Nav.Link 
                                as={Link} 
                                to="/admin" 
                                className="text-white fw-semibold px-3"
                                style={{
                                    background: 'linear-gradient(135deg, #f72585, #ff4d6d)',
                                    borderRadius: '20px',
                                    marginLeft: '5px',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-2px)'
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(247,37,133,0.3)'
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)'
                                    e.currentTarget.style.boxShadow = 'none'
                                }}
                            >
                                <FaTachometerAlt className="me-1" />
                                Admin
                            </Nav.Link>
                        )}
                    </Nav>

                    {/* Botones de sesión mejorados */}
                    <Nav className="d-flex gap-2 align-items-center">
                        {usuario ? (
                            <>
                                <div className="text-white fw-semibold px-2 py-1 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                                    <FaUser className="me-1" />
                                    {usuario.nombre.split(' ')[0]}
                                </div>
                                <Button
                                    variant="outline-light"
                                    size="sm"
                                    onClick={manejarLogout}
                                    style={{
                                        borderRadius: '20px',
                                        padding: '6px 16px',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.backgroundColor = '#f72585'
                                        e.currentTarget.style.borderColor = '#f72585'
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.backgroundColor = 'transparent'
                                        e.currentTarget.style.borderColor = 'white'
                                    }}
                                >
                                    <FaSignOutAlt className="me-1" />
                                    Salir
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    as={Link}
                                    to="/login"
                                    variant="outline-light"
                                    size="sm"
                                    style={{
                                        borderRadius: '20px',
                                        padding: '6px 20px',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.backgroundColor = 'white'
                                        e.currentTarget.style.color = '#001be3'
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.backgroundColor = 'transparent'
                                        e.currentTarget.style.color = 'white'
                                    }}
                                >
                                    Iniciar Sesión
                                </Button>
                                <Button
                                    as={Link}
                                    to="/registro"
                                    size="sm"
                                    style={{
                                        backgroundColor: '#f72585',
                                        border: 'none',
                                        borderRadius: '20px',
                                        padding: '6px 20px',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-2px)'
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(247,37,133,0.4)'
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)'
                                        e.currentTarget.style.boxShadow = 'none'
                                    }}
                                >
                                    Registrarse
                                </Button>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default BarraNavegacion