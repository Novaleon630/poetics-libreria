import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import { FaEnvelope, FaLock, FaSignInAlt, FaStore, FaArrowRight } from 'react-icons/fa'
import { useAuth } from '../contexto/AuthContexto.jsx'

function Login() {
    const [formulario, setFormulario] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(false)
    const { login } = useAuth()
    const navegar = useNavigate()

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value })
    }

    const manejarEnvio = async (e) => {
        e.preventDefault()
        setError('')
        setCargando(true)
        try {
            const datos = await login(formulario.email, formulario.password)
            if (datos.usuario.rol === 'admin') {
                navegar('/admin')
            } else {
                navegar('/productos')
            }
        } catch (err) {
            setError('Email o contraseña incorrectos')
        } finally {
            setCargando(false)
        }
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                padding: '40px 0'
            }}
        >
            <Container>
                <Row className="justify-content-center align-items-center g-0">
                    {/* Columna de la imagen de la tienda - LADO IZQUIERDO */}
                    <Col lg={5} className="d-none d-lg-block">
                        <div
                            style={{
                                background: `linear-gradient(135deg, rgba(67,97,238,0.9) 0%, rgba(114,9,183,0.9) 100%), url('/imagenes/fondo.jpg')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '24px 0 0 24px',
                                height: '550px',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: '40px',
                                    left: '30px',
                                    right: '30px'
                                }}
                            >
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <img
                                        src="/imagenes/logo.png"
                                        alt="POETICS"
                                        height="50"
                                        style={{ borderRadius: '12px', backgroundColor: 'white', padding: '5px' }}
                                    />
                                    <span style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>POETICS</span>
                                </div>
                                <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '15px' }}>
                                    ¡Bienvenido de vuelta!
                                </h4>
                                <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                    Inicia sesión para acceder a tu cuenta y disfrutar de ofertas exclusivas,
                                    seguimiento de pedidos y una experiencia de compra personalizada.
                                </p>
                                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>500+</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Productos</small>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>10k+</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Clientes felices</small>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>24/7</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Soporte online</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Columna del formulario de login */}
                    <Col xs={12} lg={5}>
                        <Card
                            className="border-0"
                            style={{
                                borderRadius: { lg: '0 24px 24px 0', xs: '24px' },
                                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                                backdropFilter: 'blur(10px)',
                                backgroundColor: 'rgba(255,255,255,0.98)'
                            }}
                        >
                            <Card.Body className="p-4 p-md-5">
                                {/* Logo solo visible en móvil */}
                                <div className="text-center mb-4 d-lg-none">
                                    <img
                                        src="/imagenes/logo.png"
                                        alt="POETICS"
                                        height="60"
                                        style={{ borderRadius: '12px' }}
                                    />
                                    <h3 className="fw-bold mt-3" style={{ color: '#1a1a2e' }}>Iniciar Sesión</h3>
                                    <p className="text-muted">Ingresa a tu cuenta POETICS</p>
                                </div>

                                {/* Logo versión escritorio */}
                                <div className="text-center mb-4 d-none d-lg-block">
                                    <img
                                        src="/imagenes/logo.png"
                                        alt="POETICS"
                                        height="55"
                                        style={{ borderRadius: '12px' }}
                                    />
                                    <h2 className="fw-bold mt-3" style={{ color: '#1a1a2e' }}>¡Hola de nuevo!</h2>
                                    <p className="text-muted">Ingresa tus credenciales para continuar</p>
                                </div>

                                {error && (
                                    <Alert variant="danger" style={{ borderRadius: '12px', borderLeft: '4px solid #dc3545' }}>
                                        <FaEnvelope className="me-2" />
                                        {error}
                                    </Alert>
                                )}

                                <Form onSubmit={manejarEnvio}>
                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaEnvelope className="me-2" style={{ color: '#4361ee' }} />
                                            Correo electrónico
                                        </Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            placeholder="ejemploCorreo@gmail.com"
                                            value={formulario.email}
                                            onChange={manejarCambio}
                                            required
                                            style={{
                                                borderRadius: '12px',
                                                padding: '12px 16px',
                                                border: '1px solid #e0e0e0',
                                                transition: 'all 0.2s'
                                            }}
                                            onFocus={e => {
                                                e.target.style.borderColor = '#4361ee'
                                                e.target.style.boxShadow = '0 0 0 3px rgba(67,97,238,0.1)'
                                            }}
                                            onBlur={e => {
                                                e.target.style.borderColor = '#e0e0e0'
                                                e.target.style.boxShadow = 'none'
                                            }}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaLock className="me-2" style={{ color: '#4361ee' }} />
                                            Contraseña
                                        </Form.Label>
                                        <Form.Control
                                            type="password"
                                            name="password"
                                            placeholder="Ingresa tu contraseña"
                                            value={formulario.password}
                                            onChange={manejarCambio}
                                            required
                                            style={{
                                                borderRadius: '12px',
                                                padding: '12px 16px',
                                                border: '1px solid #e0e0e0',
                                                transition: 'all 0.2s'
                                            }}
                                            onFocus={e => {
                                                e.target.style.borderColor = '#4361ee'
                                                e.target.style.boxShadow = '0 0 0 3px rgba(67,97,238,0.1)'
                                            }}
                                            onBlur={e => {
                                                e.target.style.borderColor = '#e0e0e0'
                                                e.target.style.boxShadow = 'none'
                                            }}
                                        />
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        className="w-100 fw-bold py-3"
                                        style={{
                                            background: 'linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%)',
                                            border: 'none',
                                            borderRadius: '12px',
                                            transition: 'all 0.2s'
                                        }}
                                        disabled={cargando}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.transform = 'translateY(-2px)'
                                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(67,97,238,0.3)'
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.transform = 'translateY(0)'
                                            e.currentTarget.style.boxShadow = 'none'
                                        }}
                                    >
                                        <FaSignInAlt className="me-2" />
                                        {cargando ? (
                                            <span>Ingresando...</span>
                                        ) : (
                                            <span>Ingresar</span>
                                        )}
                                    </Button>
                                </Form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">
                                        ¿No tienes cuenta?{' '}
                                        <Link
                                            to="/registro"
                                            style={{
                                                color: '#4361ee',
                                                fontWeight: '600',
                                                textDecoration: 'none'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                                            onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                                        >
                                            Regístrate aquí <FaArrowRight className="ms-1" size={12} />
                                        </Link>
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Login