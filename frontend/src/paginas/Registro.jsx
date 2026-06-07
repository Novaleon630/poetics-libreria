import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap'
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaStore, FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import api from '../servicios/api.js'

// Función que evalúa la fortaleza de la contraseña
const evaluarContrasena = (password) => {
    if (password.length === 0) return { nivel: 0, texto: '', variante: '' }
    let puntaje = 0
    if (password.length >= 8) puntaje++
    if (/[A-Z]/.test(password)) puntaje++
    if (/[0-9]/.test(password)) puntaje++
    if (/[^A-Za-z0-9]/.test(password)) puntaje++

    if (puntaje <= 1) return { nivel: 25, texto: 'Débil', variante: 'danger' }
    if (puntaje === 2) return { nivel: 50, texto: 'Intermedia', variante: 'warning' }
    if (puntaje === 3) return { nivel: 75, texto: 'Fuerte', variante: 'info' }
    return { nivel: 100, texto: 'Muy fuerte', variante: 'success' }
}

function Registro() {
    const [formulario, setFormulario] = useState({
        nombre: '', email: '', password: '', confirmar: ''
    })
    const [error, setError] = useState('')
    const [exito, setExito] = useState('')
    const [cargando, setCargando] = useState(false)
    const navegar = useNavigate()

    const fortaleza = evaluarContrasena(formulario.password)

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value })
    }

    const manejarEnvio = async (e) => {
        e.preventDefault()
        setError('')
        if (formulario.password !== formulario.confirmar) {
            return setError('Las contraseñas no coinciden')
        }
        if (fortaleza.nivel < 50) {
            return setError('La contraseña es muy débil, agrega números o mayúsculas')
        }
        setCargando(true)
        try {
            await api.post('/auth/registro', {
                nombre: formulario.nombre,
                email: formulario.email,
                password: formulario.password
            })
            setExito('¡Cuenta creada exitosamente! Redirigiendo...')
            setTimeout(() => navegar('/login'), 2000)
        } catch (err) {
            setError(err.response?.data?.msg || 'Error al crear la cuenta')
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
                padding: '60px 0'
            }}
        >
            <Container>
                <Row className="justify-content-center align-items-center g-0">
                    {/* Columna de la imagen de la tienda - LADO DERECHO */}
                    <Col lg={5} className="d-none d-lg-block order-lg-2">
                        <div
                            style={{
                                background: `linear-gradient(135deg, rgba(67,97,238,0.9) 0%, rgba(114,9,183,0.9) 100%), url('/imagenes/fondo.jpg')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '0 24px 24px 0',
                                height: '600px',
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
                                    ¡Únete a nuestra comunidad!
                                </h4>
                                <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                    Regístrate hoy y obtén acceso a ofertas exclusivas, seguimiento de pedidos
                                    y una experiencia de compra personalizada.
                                </p>
                                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>🎁</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Ofertas únicas</small>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>🚚</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Envío rápido</small>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>💳</div>
                                        <small style={{ color: 'rgba(255,255,255,0.7)' }}>Pagos seguros</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Columna del formulario de registro */}
                    <Col xs={12} lg={5}>
                        <Card
                            className="border-0"
                            style={{
                                borderRadius: { lg: '24px 0 0 24px', xs: '24px' },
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
                                        height="55"
                                        style={{ borderRadius: '12px' }}
                                    />
                                    <h3 className="fw-bold mt-3" style={{ color: '#1a1a2e' }}>Crear Cuenta</h3>
                                    <p className="text-muted">Únete a POETICS hoy</p>
                                </div>

                                {/* Logo versión escritorio */}
                                <div className="text-center mb-4 d-none d-lg-block">
                                    <img
                                        src="/imagenes/logo.png"
                                        alt="POETICS"
                                        height="50"
                                        style={{ borderRadius: '12px' }}
                                    />
                                    <h2 className="fw-bold mt-3" style={{ color: '#1a1a2e' }}>Crear Cuenta</h2>
                                    <p className="text-muted">Completa tus datos para registrarte</p>
                                </div>

                                {error && (
                                    <Alert variant="danger" style={{ borderRadius: '12px', borderLeft: '4px solid #dc3545' }}>
                                        {error}
                                    </Alert>
                                )}
                                {exito && (
                                    <Alert variant="success" style={{ borderRadius: '12px', borderLeft: '4px solid #28a745' }}>
                                        <FaCheckCircle className="me-2" />
                                        {exito}
                                    </Alert>
                                )}

                                <Form onSubmit={manejarEnvio}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaUser className="me-2" style={{ color: '#4361ee' }} />
                                            Nombre completo
                                        </Form.Label>
                                        <Form.Control
                                            type="text" name="nombre"
                                            placeholder="Ej: Juan Pérez"
                                            value={formulario.nombre}
                                            onChange={manejarCambio} required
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

                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaEnvelope className="me-2" style={{ color: '#4361ee' }} />
                                            Correo electrónico
                                        </Form.Label>
                                        <Form.Control
                                            type="email" name="email"
                                            placeholder="correo@ejemplo.com"
                                            value={formulario.email}
                                            onChange={manejarCambio} required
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

                                    <Form.Group className="mb-2">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaLock className="me-2" style={{ color: '#4361ee' }} />
                                            Contraseña
                                        </Form.Label>
                                        <Form.Control
                                            type="password" name="password"
                                            placeholder="Mínimo 6 caracteres"
                                            value={formulario.password}
                                            onChange={manejarCambio} required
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

                                    {/* Medidor de fortaleza */}
                                    {formulario.password && (
                                        <div className="mb-3">
                                            <ProgressBar
                                                now={fortaleza.nivel}
                                                variant={fortaleza.variante}
                                                style={{ height: '6px', borderRadius: '10px' }}
                                            />
                                            <small className={`text-${fortaleza.variante} fw-semibold`}>
                                                Contraseña {fortaleza.texto}
                                            </small>
                                        </div>
                                    )}

                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold" style={{ color: '#1a1a2e' }}>
                                            <FaLock className="me-2" style={{ color: '#4361ee' }} />
                                            Confirmar contraseña
                                        </Form.Label>
                                        <Form.Control
                                            type="password" name="confirmar"
                                            placeholder="Repite tu contraseña"
                                            value={formulario.confirmar}
                                            onChange={manejarCambio} required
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
                                        <FaUserPlus className="me-2" />
                                        {cargando ? 'Creando cuenta...' : 'Registrarme'}
                                    </Button>
                                </Form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">
                                        ¿Ya tienes cuenta?{' '}
                                        <Link
                                            to="/login"
                                            style={{
                                                color: '#4361ee',
                                                fontWeight: '600',
                                                textDecoration: 'none'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                                            onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                                        >
                                            Inicia sesión aquí <FaArrowRight className="ms-1" size={12} />
                                        </Link>
                                    </p>
                                </div>

                                <div className="text-center mt-4 pt-3 border-top">
                                    <small className="text-muted">
                                        <FaStore className="me-1" />
                                        Al registrarte aceptas nuestros términos y condiciones
                                    </small>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Registro