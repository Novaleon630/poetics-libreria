import { useState, useEffect } from 'react'
import {
    Container, Row, Col, Card, Button, Table,
    Badge, Alert, Modal, Spinner, Tabs, Tab
} from 'react-bootstrap'
import {
    FaTrash, FaShoppingCart, FaBookmark, FaArrowLeft,
    FaPlus, FaMinus, FaCheckCircle, FaHistory
} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import PedidosServicio from '../servicios/pedidos.servicio.js'
import { useAuth } from '../contexto/AuthContexto.jsx'

function Carrito() {
    const [carrito, setCarrito] = useState([])
    const [misPedidos, setMisPedidos] = useState([])
    const [cargando, setCargando] = useState(false)
    const [cargandoHist, setCargandoHist] = useState(true)
    const [error, setError] = useState('')
    const [mostrarModal, setMostrarModal] = useState(false)
    const [pedidoExito, setPedidoExito] = useState(null)
    const { usuario } = useAuth()
    const navegar = useNavigate()

    const [cargadoInicial, setCargadoInicial] = useState(false)

    // Cargar carrito desde localStorage al entrar
    useEffect(() => {
        const guardado = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(guardado)
        setCargadoInicial(true)
        cargarMisPedidos()
    }, [])

    // Guardar SOLO después de la carga inicial
    useEffect(() => {
        if (cargadoInicial) {
            localStorage.setItem('carrito', JSON.stringify(carrito))
        }
    }, [carrito, cargadoInicial])
    const cargarMisPedidos = async () => {
        setCargandoHist(true)
        try {
            const res = await PedidosServicio.misPedidos()
            setMisPedidos(res.datos || [])
        } catch {
            setMisPedidos([])
        } finally {
            setCargandoHist(false)
        }
    }

    const total = carrito.reduce((suma, p) => suma + (p.precio * p.cantidad), 0)

    const cambiarCantidad = (id, delta) => {
        setCarrito(prev => prev.map(p => {
            if (p.id === id) {
                const nueva = p.cantidad + delta
                if (nueva < 1 || nueva > p.stock) return p
                return { ...p, cantidad: nueva }
            }
            return p
        }))
    }

    const eliminarProducto = (id) => {
        setCarrito(prev => prev.filter(p => p.id !== id))
    }

    const vaciarCarrito = () => {
        setCarrito([])
        localStorage.removeItem('carrito')
    }

    const confirmarPedido = async (tipo) => {
        if (!usuario) return navegar('/login')
        setError('')
        setCargando(true)
        setMostrarModal(false)
        try {
            const productos = carrito.map(p => ({
                id_producto: p.id,
                cantidad: p.cantidad,
                precio_unit: p.precio
            }))
            const respuesta = await PedidosServicio.crear({ tipo, productos })
            setPedidoExito({ tipo, total: respuesta.datos.total, id: respuesta.datos.id_pedido })
            vaciarCarrito()
            cargarMisPedidos()
        } catch (err) {
            setError(err.response?.data?.msg || 'Error al procesar el pedido')
        } finally {
            setCargando(false)
        }
    }

    const colorEstado = (estado) => {
        if (estado === 'pagado') return 'success'
        if (estado === 'cancelado') return 'danger'
        return 'warning'
    }

    // ── PANTALLA DE ÉXITO ─────────────────────────────────
    if (pedidoExito) {
        return (
            <div style={{ minHeight: '80vh', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center' }}>
                <Container>
                    <Row className="justify-content-center">
                        <Col md={6} className="text-center">
                            <Card className="border-0 shadow-sm p-5" style={{ borderRadius: '20px' }}>
                                <FaCheckCircle size={64} color="#4361ee" className="mx-auto mb-4" />
                                <h3 className="fw-bold mb-2">
                                    {pedidoExito.tipo === 'compra' ? 'Compra Exitosa' : 'Reserva Exitosa'}
                                </h3>
                                <p className="text-muted mb-1">
                                    Pedido N° <strong>{pedidoExito.id}</strong>
                                </p>
                                <p className="text-muted mb-4">
                                    Total: <strong style={{ color: '#4361ee' }}>
                                        Bs. {Number(pedidoExito.total).toFixed(2)}
                                    </strong>
                                </p>
                                {pedidoExito.tipo === 'reserva' && (
                                    <Alert variant="info" className="text-start small">
                                        Tu reserva fue registrada. Recuerda pasar por
                                        la tienda a recoger y pagar en 48 horas.
                                    </Alert>
                                )}
                                <div className="d-flex gap-3 justify-content-center mt-2">
                                    <Button
                                        as={Link} to="/productos"
                                        style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px' }}
                                    >
                                        Seguir Comprando
                                    </Button>
                                    <Button
                                        variant="outline-primary"
                                        onClick={() => setPedidoExito(null)}
                                        style={{ borderRadius: '10px', borderColor: '#4361ee', color: '#4361ee' }}
                                    >
                                        Ver mis pedidos
                                    </Button>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        )
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>

            {/* Encabezado */}
            <div style={{ backgroundColor: '#1a1a2e', padding: '40px 0' }}>
                <Container>
                    <h2 className="fw-bold text-white mb-0">
                        <FaShoppingCart className="me-3" />
                        Mi Carrito y Pedidos
                    </h2>
                    <p className="text-white-50 mb-0 mt-1">
                        Gestiona tus compras y reservas en POETICS
                    </p>
                </Container>
            </div>

            <Container className="py-5">
                {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

                <Tabs defaultActiveKey="carrito" className="mb-4">

                    {/* ══ PESTAÑA CARRITO ══ */}
                    <Tab eventKey="carrito" title={
                        <span>
                            <FaShoppingCart className="me-2" />
                            Carrito ({carrito.length})
                        </span>
                    }>
                        {carrito.length === 0 ? (
                            <div className="text-center py-5">
                                <FaShoppingCart size={70} color="#dee2e6" className="mb-4" />
                                <h5 className="fw-bold text-muted mb-3">Tu carrito esta vacio</h5>
                                <p className="text-muted mb-4">Agrega productos desde el catalogo</p>
                                <Button
                                    as={Link} to="/productos"
                                    style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px', padding: '10px 30px' }}
                                >
                                    <FaArrowLeft className="me-2" />
                                    Ver Productos
                                </Button>
                            </div>
                        ) : (
                            <Row className="g-4">
                                <Col lg={8}>
                                    <Card className="border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                                        <Table responsive className="mb-0">
                                            <thead style={{ backgroundColor: '#f8f9fa' }}>
                                                <tr>
                                                    <th className="py-3 px-4">Producto</th>
                                                    <th className="py-3 text-center">Cantidad</th>
                                                    <th className="py-3 text-center">Precio</th>
                                                    <th className="py-3 text-center">Subtotal</th>
                                                    <th className="py-3 text-center">Quitar</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {carrito.map(producto => (
                                                    <tr key={producto.id}>
                                                        <td className="py-3 px-4">
                                                            <div className="d-flex align-items-center gap-3">
                                                                <img
                                                                    src={producto.imagen}
                                                                    alt={producto.nombre}
                                                                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                                                                    onError={e => { e.target.src = '/imagenes/logo.png' }}
                                                                />
                                                                <div>
                                                                    <p className="fw-semibold mb-0 small">{producto.nombre}</p>
                                                                    <small className="text-muted">{producto.categoria}</small>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 text-center">
                                                            <div className="d-flex align-items-center justify-content-center gap-2">
                                                                <Button size="sm" variant="outline-secondary"
                                                                    style={{ borderRadius: '50%', width: '28px', height: '28px', padding: 0 }}
                                                                    onClick={() => cambiarCantidad(producto.id, -1)}>
                                                                    <FaMinus size={10} />
                                                                </Button>
                                                                <span className="fw-bold">{producto.cantidad}</span>
                                                                <Button size="sm" variant="outline-secondary"
                                                                    style={{ borderRadius: '50%', width: '28px', height: '28px', padding: 0 }}
                                                                    onClick={() => cambiarCantidad(producto.id, 1)}>
                                                                    <FaPlus size={10} />
                                                                </Button>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 text-center fw-semibold">
                                                            Bs. {Number(producto.precio).toFixed(2)}
                                                        </td>
                                                        <td className="py-3 text-center fw-bold" style={{ color: '#4361ee' }}>
                                                            Bs. {(producto.precio * producto.cantidad).toFixed(2)}
                                                        </td>
                                                        <td className="py-3 text-center">
                                                            <Button variant="outline-danger" size="sm"
                                                                style={{ borderRadius: '8px' }}
                                                                onClick={() => eliminarProducto(producto.id)}>
                                                                <FaTrash />
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </Card>
                                    <Button variant="outline-danger" size="sm"
                                        className="mt-3" style={{ borderRadius: '8px' }}
                                        onClick={vaciarCarrito}>
                                        <FaTrash className="me-2" />Vaciar Carrito
                                    </Button>
                                </Col>

                                <Col lg={4}>
                                    <Card className="border-0 shadow-sm"
                                        style={{ borderRadius: '16px', position: 'sticky', top: '20px' }}>
                                        <Card.Header className="fw-bold text-white"
                                            style={{ backgroundColor: '#1a1a2e', border: 'none', borderRadius: '16px 16px 0 0', padding: '16px 20px' }}>
                                            Resumen del Pedido
                                        </Card.Header>
                                        <Card.Body className="p-4">
                                            {carrito.map(p => (
                                                <div key={p.id} className="d-flex justify-content-between mb-2">
                                                    <small className="text-muted">{p.nombre} x{p.cantidad}</small>
                                                    <small className="fw-semibold">Bs. {(p.precio * p.cantidad).toFixed(2)}</small>
                                                </div>
                                            ))}
                                            <hr />
                                            <div className="d-flex justify-content-between mb-4">
                                                <span className="fw-bold">Total</span>
                                                <span className="fw-bold fs-5" style={{ color: '#4361ee' }}>
                                                    Bs. {total.toFixed(2)}
                                                </span>
                                            </div>
                                            <Button className="w-100 btn-poetics fw-bold mb-3"
                                                style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px', padding: '12px' }}
                                                disabled={cargando}
                                                onClick={() => confirmarPedido('compra')}>
                                                {cargando
                                                    ? <Spinner animation="border" size="sm" />
                                                    : <><FaShoppingCart className="me-2" />Confirmar Compra</>
                                                }
                                            </Button>
                                            <Button className="w-100 btn-poetics fw-bold"
                                                variant="outline-primary"
                                                style={{ borderRadius: '10px', padding: '12px', borderColor: '#4361ee', color: '#4361ee' }}
                                                disabled={cargando}
                                                onClick={() => setMostrarModal(true)}>
                                                <FaBookmark className="me-2" />
                                                Reservar Productos
                                            </Button>
                                            <p className="text-muted small text-center mt-3 mb-0">
                                                La reserva requiere pago al recoger en tienda
                                            </p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        )}
                    </Tab>

                    {/* ══ PESTAÑA MIS PEDIDOS ══ */}
                    <Tab eventKey="historial" title={
                        <span>
                            <FaHistory className="me-2" />
                            Mis Pedidos ({misPedidos.length})
                        </span>
                    }>
                        {cargandoHist ? (
                            <div className="text-center py-5">
                                <Spinner animation="border" style={{ color: '#4361ee' }} />
                            </div>
                        ) : misPedidos.length === 0 ? (
                            <div className="text-center py-5">
                                <FaHistory size={70} color="#dee2e6" className="mb-4" />
                                <h5 className="fw-bold text-muted mb-3">No tienes pedidos aun</h5>
                                <p className="text-muted mb-4">Realiza tu primera compra o reserva</p>
                                <Button as={Link} to="/productos"
                                    style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px', padding: '10px 30px' }}>
                                    Ver Productos
                                </Button>
                            </div>
                        ) : (
                            <Card className="border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                                <Table responsive hover className="mb-0">
                                    <thead style={{ backgroundColor: '#f8f9fa' }}>
                                        <tr>
                                            <th className="py-3 px-4">N° Pedido</th>
                                            <th className="py-3 text-center">Tipo</th>
                                            <th className="py-3 text-center">Productos</th>
                                            <th className="py-3 text-center">Total</th>
                                            <th className="py-3 text-center">Estado</th>
                                            <th className="py-3 text-center">Fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {misPedidos.map(pedido => (
                                            <tr key={pedido.id}>
                                                <td className="py-3 px-4 fw-bold">#{pedido.id}</td>
                                                <td className="py-3 text-center">
                                                    <Badge bg={pedido.tipo === 'reserva' ? 'info' : 'primary'}>
                                                        {pedido.tipo}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 text-center">
                                                    {pedido.cantidad_productos} producto(s)
                                                </td>
                                                <td className="py-3 text-center fw-bold" style={{ color: '#4361ee' }}>
                                                    Bs. {Number(pedido.total).toFixed(2)}
                                                </td>
                                                <td className="py-3 text-center">
                                                    <Badge bg={colorEstado(pedido.estado)}>
                                                        {pedido.estado}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 text-center small text-muted">
                                                    {new Date(pedido.creado_en).toLocaleDateString('es-BO')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </Card>
                        )}
                    </Tab>
                </Tabs>
            </Container>

            {/* Modal reserva */}
            <Modal show={mostrarModal} onHide={() => setMostrarModal(false)} centered>
                <Modal.Header closeButton style={{ borderBottom: 'none' }}>
                    <Modal.Title className="fw-bold">Confirmar Reserva</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <p className="text-muted">
                        Estas a punto de reservar <strong>{carrito.length} producto(s)</strong> por un total de{' '}
                        <strong style={{ color: '#4361ee' }}>Bs. {total.toFixed(2)}</strong>.
                    </p>
                    <Alert variant="info" className="small">
                        Recuerda pasar por la tienda POETICS a recoger y pagar
                        tus productos en un plazo de 48 horas.
                    </Alert>
                </Modal.Body>
                <Modal.Footer style={{ borderTop: 'none' }}>
                    <Button variant="outline-secondary" onClick={() => setMostrarModal(false)}
                        style={{ borderRadius: '10px' }}>
                        Cancelar
                    </Button>
                    <Button style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px' }}
                        onClick={() => confirmarPedido('reserva')}>
                        <FaBookmark className="me-2" />
                        Confirmar Reserva
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default Carrito