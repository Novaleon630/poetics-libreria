// frontend/src/paginas/Inicio.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Button, Card, Form, InputGroup, Badge } from 'react-bootstrap'
import {
  FaSearch, FaBook, FaPencilAlt, FaUniversity,
  FaPalette, FaLaptop, FaArrowRight, FaMapMarkerAlt,
  FaPhone, FaEnvelope, FaClock, FaStar,
  FaShieldAlt, FaTruck, FaShoppingCart
} from 'react-icons/fa'
import ProductosServicio from '../servicios/productos.servicio.js'
import { useAuth } from '../contexto/AuthContexto.jsx'

const categorias = [
  { icono: <FaPencilAlt size={20} />, nombre: 'Escolar', color: '#4361ee' },
  { icono: <FaBook size={20} />, nombre: 'Oficina', color: '#3a0ca3' },
  { icono: <FaUniversity size={20} />, nombre: 'Universidad', color: '#7209b7' },
  { icono: <FaPalette size={20} />, nombre: 'Arte', color: '#f72585' },
  { icono: <FaLaptop size={20} />, nombre: 'Tecnologia', color: '#4cc9f0' },
]

const ventajas = [
  { icono: <FaStar size={24} />, titulo: 'Calidad Garantizada', descripcion: 'Solo marcas reconocidas y productos de calidad comprobada.', color: '#f72585' },
  { icono: <FaShieldAlt size={24} />, titulo: 'Compra Segura', descripcion: 'Tu informacion y pagos protegidos en todo momento.', color: '#4361ee' },
  { icono: <FaTruck size={24} />, titulo: 'Reserva Online', descripcion: 'Reserva desde casa y recoge en nuestra tienda sin filas.', color: '#3a0ca3' },
]

function Inicio() {
  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const { usuario } = useAuth()
  const navegar = useNavigate()

  useEffect(() => {
    ProductosServicio.obtenerTodos()
      .then(res => setProductos(res.datos.slice(0, 8)))
      .catch(() => { })
  }, [])

  const buscarProducto = (e) => {
    e.preventDefault()
    navegar(`/productos?buscar=${busqueda}`)
  }

  const agregarAlCarrito = (producto) => {
    if (!usuario) return navegar('/login')
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
    const existe = carrito.find(p => p.id === producto.id)
    if (existe) { existe.cantidad++ }
    else { carrito.push({ ...producto, cantidad: 1 }) }
    localStorage.setItem('carrito', JSON.stringify(carrito))
    alert(`"${producto.nombre}" agregado al carrito`)
  }

  return (
    <div style={{ backgroundColor: '#f5f5f5' }}>

      {/* ══════════════════════════════════════
                BLOQUE 1 — HERO CON IMAGEN DE FONDO (TU ORIGINAL)
            ══════════════════════════════════════ */}
      <div style={{
        backgroundImage: 'url(/imagenes/fondo.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
        minHeight: '480px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Capa oscura (la misma que tenías) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(9, 9, 9, 0.65)'
        }} />

        <Container style={{ position: 'relative', zIndex: 1 }}>
          <Row className="justify-content-center text-center">
            <Col md={8}>
              {/* Logo con animación suave */}
              <img
                src="/imagenes/logo.png"
                alt="POETICS"
                height="80"
                className="mb-3"
                style={{
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
              />
              <h1 className="fw-bold text-white mb-2" style={{ fontSize: '2.4rem' }}>
                Tu librería en un solo lugar
              </h1>
              <p className="text-white-50 mb-4" style={{ fontSize: '1.1rem' }}>
                Útiles escolares, universitarios, arte y oficina
              </p>

              {/* Buscador grande - TU MISMO */}
              <Form onSubmit={buscarProducto}>
                <InputGroup style={{
                  borderRadius: '50px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                }}>
                  <Form.Control
                    size="lg"
                    placeholder="¿Qué producto estás buscando?"
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                    style={{ border: 'none', padding: '16px 24px', fontSize: '1rem' }}
                  />
                  <Button
                    type="submit"
                    style={{
                      backgroundColor: '#4361ee',
                      border: 'none',
                      padding: '0 28px',
                      fontSize: '1rem'
                    }}
                  >
                    <FaSearch className="me-2" />
                    Buscar
                  </Button>
                </InputGroup>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ══════════════════════════════════════
                BLOQUE 2 — CATEGORÍAS + PRODUCTOS
                Layout lateral: categorías a la izquierda
            ══════════════════════════════════════ */}
      <Container className="py-5">
        <Row className="g-4">

          {/* Columna lateral de categorías - MEJORADA VISUALMENTE */}
          <Col md={3} lg={2}>
            <Card className="border-0 shadow-sm" style={{ borderRadius: '20px', overflow: 'hidden', position: 'sticky', top: '20px' }}>
              <Card.Header
                className="fw-bold text-white"
                style={{ backgroundColor: '#1a1a2e', padding: '14px 16px', border: 'none' }}
              >
                📁 Categorías
              </Card.Header>
              <Card.Body className="p-0">
                <Link
                  to="/productos"
                  className="d-flex align-items-center gap-2 px-3 py-3 text-decoration-none"
                  style={{ color: '#4361ee', fontWeight: '600', borderBottom: '1px solid #f0f0f0' }}
                >
                  📦 Todos los productos
                  <FaArrowRight size={12} className="ms-auto" />
                </Link>
                {categorias.map((cat, i) => (
                  <Link
                    key={i}
                    to={`/productos?categoria=${cat.nombre}`}
                    className="d-flex align-items-center gap-2 px-3 py-3 text-decoration-none"
                    style={{
                      color: '#333',
                      borderBottom: i < categorias.length - 1 ? '1px solid #f0f0f0' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#f0f2ff'
                      e.currentTarget.style.paddingLeft = '20px'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.paddingLeft = '12px'
                    }}
                  >
                    <span style={{ color: cat.color }}>{cat.icono}</span>
                    <span className="small fw-semibold">{cat.nombre}</span>
                    <FaArrowRight size={10} className="ms-auto" style={{ opacity: 0.5 }} />
                  </Link>
                ))}
              </Card.Body>
            </Card>
          </Col>

          {/* Grid de productos destacados - MEJORADO VISUALMENTE */}
          <Col md={9} lg={10}>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
              <div>
                <h5 className="fw-bold mb-0" style={{ fontSize: '1.3rem' }}> Productos Destacados</h5>
                <small className="text-muted">Lo más buscado en POETICS</small>
              </div>
              <Button
                as={Link} to="/productos"
                variant="outline-primary"
                size="sm"
                style={{ borderRadius: '25px', borderColor: '#4361ee', color: '#4361ee' }}
              >
                Ver todos <FaArrowRight className="ms-1" />
              </Button>
            </div>

            <Row className="g-3">
              {productos.map(producto => (
                <Col key={producto.id} xs={6} sm={6} md={4} lg={3}>
                  <Card
                    className="border-0 h-100"
                    style={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-5px)'
                      e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.1)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div style={{ height: '160px', overflow: 'hidden', backgroundColor: '#f8f9fa' }}>
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        onError={e => { e.target.src = '/imagenes/logo.png' }}
                      />
                    </div>
                    <Card.Body className="p-3 d-flex flex-column">
                      <p className="fw-semibold small mb-1" style={{ lineHeight: '1.3' }}>
                        {producto.nombre}
                      </p>
                      <p className="fw-bold mb-2" style={{ color: '#4361ee', fontSize: '1.1rem' }}>
                        Bs. {producto.precio}
                      </p>
                      <small className="text-muted mb-3">
                        📦 Stock: {producto.stock} unidades
                      </small>
                      <Button
                        size="sm"
                        className="w-100 mt-auto"
                        style={{
                          backgroundColor: '#4361ee',
                          border: 'none',
                          borderRadius: '10px',
                          transition: 'all 0.2s'
                        }}
                        onClick={() => agregarAlCarrito(producto)}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f72585'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#4361ee'}
                      >
                        🛒 Agregar al Carrito
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>

      {/* ══════════════════════════════════════
                BLOQUE 3 — VENTAJAS (TU MISMO, MEJOR VISUAL)
            ══════════════════════════════════════ */}
      <div style={{ backgroundColor: '#ffffff', padding: '60px 0', borderTop: '1px solid #eee' }}>
        <Container>
          <div className="text-center mb-5">
            <Badge style={{ backgroundColor: '#4361ee15', color: '#ffffff', padding: '8px 16px', borderRadius: '25px' }}>
              🌟 ¿Por qué elegir POETICS?
            </Badge>
            <h2 className="fw-bold mt-3">Ventajas de comprar con nosotros</h2>
          </div>
          <Row className="g-4 justify-content-center text-center">
            {ventajas.map((v, i) => (
              <Col key={i} xs={12} md={4}>
                <div style={{
                  padding: '30px 20px',
                  borderRadius: '20px',
                  backgroundColor: '#f8f9fa',
                  transition: 'all 0.3s ease',
                  height: '100%'
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.backgroundColor = 'white'
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.08)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.backgroundColor = '#f8f9fa'
                    e.currentTarget.style.boxShadow = 'none'
                  }}>
                  <div className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '60px', height: '60px',
                      borderRadius: '50%',
                      backgroundColor: v.color + '15',
                      color: v.color
                    }}>
                    {v.icono}
                  </div>
                  <h6 className="fw-bold">{v.titulo}</h6>
                  <p className="text-muted small mb-0">{v.descripcion}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* ══════════════════════════════════════
                BLOQUE 4 — NOSOTROS + CONTACTO (TU ORIGINAL - RESPETADO)
            ══════════════════════════════════════ */}
      <div style={{ backgroundColor: '#1a1a2e', padding: '70px 0' }}>
        <Container>
          <Row className="g-5 align-items-start">

            {/* Columna izquierda: Nuestra Historia (TU TEXTO ORIGINAL) */}
            <Col md={6}>
              <Badge style={{ backgroundColor: '#4361ee', borderRadius: '20px', padding: '6px 14px' }} className="mb-3">
                📖 Nuestra Historia
              </Badge>
              <h3 className="fw-bold text-white mb-3">Conoce POETICS</h3>
              <p className="text-white-50" style={{ lineHeight: '1.9' }}>
                POETICS nació en 2010 con una visión clara: ser el espacio donde
                estudiantes, profesionales y artistas encuentren todo lo que necesitan.
                Desde una pequeña papelería de barrio crecimos hasta convertirnos en
                una de las librerías más completas de la ciudad.
              </p>
              <p className="text-white-50" style={{ lineHeight: '1.9' }}>
                Hoy contamos con más de 500 productos entre útiles escolares,
                material universitario, artículos de oficina y materiales artísticos,
                todos seleccionados con criterio de calidad.
              </p>
              <Button
                as={Link} to="/productos"
                style={{
                  backgroundColor: '#4361ee',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '10px 28px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#f72585'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#4361ee'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Ver Catálogo <FaArrowRight className="ms-2" />
              </Button>
            </Col>

            {/* Columna derecha: Contacto (TU TEXTO ORIGINAL) */}
            <Col md={6}>
              <Badge style={{ backgroundColor: '#7209b7', borderRadius: '20px', padding: '6px 14px' }} className="mb-3">
                📞 Contacto
              </Badge>
              <h3 className="fw-bold text-white mb-4">Dónde Encontrarnos</h3>
              <div className="d-flex flex-column gap-4">
                {[
                  { icono: <FaMapMarkerAlt />, color: '#4361ee', titulo: 'Dirección', texto: 'Av. 16 de Julio N° 1234, El Prado, La Paz, Bolivia' },
                  { icono: <FaPhone />, color: '#7209b7', titulo: 'Teléfono', texto: '+591 2 123-4567' },
                  { icono: <FaEnvelope />, color: '#f72585', titulo: 'Correo', texto: 'contacto@poetics.com.bo' },
                  { icono: <FaClock />, color: '#4cc9f0', titulo: 'Horario', texto: 'Lun–Vie: 8:00–19:00 | Sáb: 9:00–14:00' },
                ].map((item, i) => (
                  <div key={i} className="d-flex align-items-start gap-3">
                    <div style={{
                      minWidth: '40px', height: '40px',
                      borderRadius: '50%',
                      backgroundColor: item.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontSize: '14px',
                      transition: 'transform 0.2s'
                    }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                      {item.icono}
                    </div>
                    <div>
                      <p className="text-white fw-semibold mb-0 small">{item.titulo}</p>
                      <p className="text-white-50 mb-0 small">{item.texto}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ══════════════════════════════════════
                BLOQUE 5 — LLAMADA A LA ACCIÓN (TU ORIGINAL)
            ══════════════════════════════════════ */}
      <div style={{ backgroundColor: '#4361ee', padding: '60px 0' }}>
        <Container className="text-center">
          <h3 className="fw-bold text-white mb-2">🚀 ¿Listo para empezar?</h3>
          <p className="text-white-50 mb-4">
            Regístrate gratis y accede a todo el catálogo de POETICS
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Button
              as={Link} to="/registro" size="lg"
              variant="light"
              style={{
                borderRadius: '30px',
                padding: '12px 32px',
                fontWeight: 'bold',
                color: '#4361ee',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.backgroundColor = '#f72585'
                e.currentTarget.style.color = 'white'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.backgroundColor = 'white'
                e.currentTarget.style.color = '#4361ee'
              }}
            >
              Crear Cuenta Gratis
            </Button>
            <Button
              as={Link} to="/productos" size="lg"
              variant="outline-light"
              style={{
                borderRadius: '30px',
                padding: '12px 32px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.backgroundColor = 'white'
                e.currentTarget.style.color = '#4361ee'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'white'
              }}
            >
              Ver Productos <FaArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </div>

      {/* FOOTER - TU MISMO */}
      <footer style={{ backgroundColor: '#0d0d1a', padding: '28px 0' }}>
        <Container className="text-center">
          <img src="/imagenes/logo.png" alt="POETICS" height="32"
            style={{ borderRadius: '6px', marginBottom: '8px' }} />
          <p className="text-white-50 mb-0 small">
            © 2024 POETICS Librería y Papelería — Todos los derechos reservados
          </p>
        </Container>
      </footer>

    </div>
  )
}

export default Inicio