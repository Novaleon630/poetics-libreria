import { useState, useEffect } from 'react'
import {
    Container, Row, Col, Card, Button, Table, Badge,
    Modal, Form, Alert, Spinner, Tab, Tabs
} from 'react-bootstrap'
import {
    FaPlus, FaEdit, FaTrash, FaBox,
    FaShoppingBag, FaCheck, FaTimes, FaEye
} from 'react-icons/fa'
import ProductosServicio from '../servicios/productos.servicio.js'
import PedidosServicio from '../servicios/pedidos.servicio.js'
import Grafico from '../componentes/Grafico.jsx'
import api from '../servicios/api.js'

const formularioVacio = {
    nombre: '', descripcion: '', precio: '',
    stock: '', imagen: '', id_categoria: ''
}

const categoriaOpciones = [
    { id: 1, nombre: 'Escolar' },
    { id: 2, nombre: 'Oficina' },
    { id: 3, nombre: 'Universidad' },
    { id: 4, nombre: 'Arte' },
    { id: 5, nombre: 'Tecnologia' },
]

function Admin() {
    const [productos, setProductos] = useState([])
    const [pedidos, setPedidos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')
    const [exito, setExito] = useState('')
    const [mostrarModal, setMostrarModal] = useState(false)
    const [formulario, setFormulario] = useState(formularioVacio)
    const [editandoId, setEditandoId] = useState(null)
    const [guardando, setGuardando] = useState(false)
    const [mostrarDetalle, setMostrarDetalle] = useState(false)
    const [detallePedido, setDetallePedido] = useState([])
    const [pedidoSelec, setPedidoSelec] = useState(null)

    useEffect(() => { cargarTodo() }, [])

    const cargarTodo = async () => {
        setCargando(true)
        try {
            const [resProductos, resPedidos] = await Promise.all([
                ProductosServicio.obtenerTodos(),
                PedidosServicio.obtenerTodos()
            ])
            setProductos(resProductos.datos)
            setPedidos(resPedidos.datos)
        } catch (err) {
            setError('Error al cargar los datos')
        } finally {
            setCargando(false)
        }
    }

    const abrirModalCrear = () => {
        setFormulario(formularioVacio)
        setEditandoId(null)
        setMostrarModal(true)
    }

    const abrirModalEditar = (producto) => {
        setFormulario({
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            precio: producto.precio,
            stock: producto.stock,
            imagen: producto.imagen || '',
            id_categoria: producto.id_categoria || ''
        })
        setEditandoId(producto.id)
        setMostrarModal(true)
    }

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value })
    }

    const guardarProducto = async (e) => {
        e.preventDefault()
        setError('')
        setGuardando(true)
        try {
            if (editandoId) {
                await ProductosServicio.actualizar(editandoId, formulario)
                setExito('Producto actualizado correctamente')
            } else {
                await ProductosServicio.crear(formulario)
                setExito('Producto creado correctamente')
            }
            setMostrarModal(false)
            cargarTodo()
            setTimeout(() => setExito(''), 3000)
        } catch (err) {
            setError(err.response?.data?.msg || 'Error al guardar el producto')
        } finally {
            setGuardando(false)
        }
    }

    const eliminarProducto = async (id, nombre) => {
        if (!window.confirm(`Eliminar "${nombre}"?`)) return
        try {
            await ProductosServicio.eliminar(id)
            setExito(`"${nombre}" eliminado correctamente`)
            cargarTodo()
            setTimeout(() => setExito(''), 3000)
        } catch (err) {
            setError('Error al eliminar el producto')
        }
    }

    const verDetallePedido = async (pedido) => {
        setPedidoSelec(pedido)
        try {
            const res = await PedidosServicio.obtenerDetalle(pedido.id)
            setDetallePedido(res.datos)
        } catch {
            setDetallePedido([])
        }
        setMostrarDetalle(true)
    }

    const cambiarEstado = async (id, estado) => {
        try {
            await PedidosServicio.actualizarEstado(id, estado)
            setExito('Estado del pedido actualizado')
            cargarTodo()
            setMostrarDetalle(false)
            setTimeout(() => setExito(''), 3000)
        } catch {
            setError('Error al actualizar el estado')
        }
    }

    const colorEstado = (estado) => {
        if (estado === 'pagado') return 'success'
        if (estado === 'cancelado') return 'danger'
        return 'warning'
    }

    if (cargando) {
        return (
            <div className="d-flex justify-content-center align-items-center"
                style={{ minHeight: '60vh' }}>
                <Spinner animation="border" style={{ color: '#4361ee' }} />
            </div>
        )
    }

    const descargarReporte = async () => {
        try {
            const respuesta = await api.get('/reporte/pedidos', {
                responseType: 'blob'
            })
            const url = window.URL.createObjectURL(new Blob([respuesta.data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', 'reporte-poetics.pdf')
            document.body.appendChild(link)
            link.click()
            link.remove()
        } catch (error) {
            setError('Error al generar el reporte')
        }
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            {/* === SECCIÓN DEL TÍTULO === */}
            <div style={{
                backgroundColor: '#4361ee',
                padding: '30px 0',
                marginBottom: '0'
            }}>
                <Container>
                    <div className="d-flex justify-content-between align-items-center flex-wrap" style={{ gap: '15px' }}>
                        <div>
                            <h2 className="fw-bold text-white mb-0">Panel Administrador</h2>
                            <p className="text-white-50 mb-0 mt-1">Gestión completa de POETICS</p>
                        </div>
                        <Button
                            onClick={descargarReporte}
                            style={{ backgroundColor: '#f72585', border: 'none', borderRadius: '10px', padding: '10px 20px' }}
                        >
                            Descargar Reporte PDF
                        </Button>
                    </div>
                </Container>
            </div>

            <Container className="py-4">
                {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
                {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}

                {/* Tarjetas resumen */}
                <Row className="g-4 mb-5">
                    <Col xs={6} md={3}>
                        <Card className="border-0 shadow-sm text-center" style={{ borderRadius: '16px' }}>
                            <Card.Body className="py-4">
                                <FaBox size={28} color="#4361ee" className="mb-2" />
                                <h3 className="fw-bold mb-0">{productos.length}</h3>
                                <small className="text-muted">Productos activos</small>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xs={6} md={3}>
                        <Card className="border-0 shadow-sm text-center" style={{ borderRadius: '16px' }}>
                            <Card.Body className="py-4">
                                <FaShoppingBag size={28} color="#7209b7" className="mb-2" />
                                <h3 className="fw-bold mb-0">{pedidos.length}</h3>
                                <small className="text-muted">Pedidos totales</small>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xs={6} md={3}>
                        <Card className="border-0 shadow-sm text-center" style={{ borderRadius: '16px' }}>
                            <Card.Body className="py-4">
                                <FaCheck size={28} color="#28a745" className="mb-2" />
                                <h3 className="fw-bold mb-0">
                                    {pedidos.filter(p => p.estado === 'pagado').length}
                                </h3>
                                <small className="text-muted">Pedidos pagados</small>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xs={6} md={3}>
                        <Card className="border-0 shadow-sm text-center" style={{ borderRadius: '16px' }}>
                            <Card.Body className="py-4">
                                <FaTimes size={28} color="#dc3545" className="mb-2" />
                                <h3 className="fw-bold mb-0">
                                    {pedidos.filter(p => p.estado === 'pendiente').length}
                                </h3>
                                <small className="text-muted">Pendientes</small>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Pestañas */}
                <Tabs defaultActiveKey="productos" className="mb-4">

                    <Tab eventKey="productos" title="Productos">
                        <Card className="border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                            <Card.Header
                                className="d-flex justify-content-between align-items-center"
                                style={{ backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0', padding: '16px 20px' }}
                            >
                                <span className="fw-bold">Lista de Productos ({productos.length})</span>
                                <Button
                                    style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '8px' }}
                                    size="sm"
                                    onClick={abrirModalCrear}
                                >
                                    <FaPlus className="me-2" />
                                    Nuevo Producto
                                </Button>
                            </Card.Header>
                            <div style={{ overflowX: 'auto' }}>
                                <Table responsive hover className="mb-0" style={{ minWidth: '600px' }}>
                                    <thead style={{ backgroundColor: '#f8f9fa' }}>
                                        <tr>
                                            <th className="py-3 px-4">Producto</th>
                                            <th className="py-3 text-center">Categoria</th>
                                            <th className="py-3 text-center">Precio</th>
                                            <th className="py-3 text-center">Stock</th>
                                            <th className="py-3 text-center">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productos.map(producto => (
                                            <tr key={producto.id}>
                                                <td className="py-3 px-4">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <img
                                                            src={producto.imagen}
                                                            alt={producto.nombre}
                                                            style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '8px' }}
                                                            onError={e => { e.target.src = '/imagenes/logo.png' }}
                                                        />
                                                        <span className="fw-semibold small">{producto.nombre}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3 text-center">
                                                    <Badge style={{ backgroundColor: '#4361ee', color: 'white', borderRadius: '20px', padding: '5px 10px' }}>
                                                        {producto.categoria}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 text-center fw-bold" style={{ color: '#4361ee' }}>
                                                    Bs. {producto.precio}
                                                </td>
                                                <td className="py-3 text-center">
                                                    <Badge bg={producto.stock > 10 ? 'success' : producto.stock > 0 ? 'warning' : 'danger'}>
                                                        {producto.stock}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 text-center">
                                                    <div className="d-flex gap-2 justify-content-center">
                                                        <Button size="sm" variant="outline-primary"
                                                            style={{ borderRadius: '8px' }}
                                                            onClick={() => abrirModalEditar(producto)}>
                                                            <FaEdit />
                                                        </Button>
                                                        <Button size="sm" variant="outline-danger"
                                                            style={{ borderRadius: '8px' }}
                                                            onClick={() => eliminarProducto(producto.id, producto.nombre)}>
                                                            <FaTrash />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                        </Card>
                    </Tab>

                    <Tab eventKey="pedidos" title="Pedidos">
                        <Card className="border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                            <Card.Header style={{ backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0', padding: '16px 20px' }}>
                                <span className="fw-bold">Lista de Pedidos ({pedidos.length})</span>
                            </Card.Header>
                            <div style={{ overflowX: 'auto' }}>
                                <Table responsive hover className="mb-0" style={{ minWidth: '700px' }}>
                                    <thead style={{ backgroundColor: '#f8f9fa' }}>
                                        <tr>
                                            <th className="py-3 px-4">N° Pedido</th>
                                            <th className="py-3">Cliente</th>
                                            <th className="py-3 text-center">Tipo</th>
                                            <th className="py-3 text-center">Total</th>
                                            <th className="py-3 text-center">Estado</th>
                                            <th className="py-3 text-center">Fecha</th>
                                            <th className="py-3 text-center">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pedidos.map(pedido => (
                                            <tr key={pedido.id}>
                                                <td className="py-3 px-4 fw-bold">#{pedido.id}</td>
                                                <td className="py-3">
                                                    <p className="mb-0 fw-semibold small">{pedido.cliente}</p>
                                                    <small className="text-muted">{pedido.email}</small>
                                                </td>
                                                <td className="py-3 text-center">
                                                    <Badge bg={pedido.tipo === 'reserva' ? 'info' : 'primary'}>
                                                        {pedido.tipo}
                                                    </Badge>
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
                                                <td className="py-3 text-center">
                                                    <Button size="sm" variant="outline-secondary"
                                                        style={{ borderRadius: '8px' }}
                                                        onClick={() => verDetallePedido(pedido)}>
                                                        <FaEye />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                        </Card>
                    </Tab>

                    <Tab eventKey="estadisticas" title="Estadisticas">
                        <Grafico pedidos={pedidos} productos={productos} />
                    </Tab>

                </Tabs>
            </Container>

            {/* Modal crear/editar producto */}
            <Modal show={mostrarModal} onHide={() => setMostrarModal(false)} size="lg" centered>
                <Modal.Header closeButton style={{ borderBottom: 'none' }}>
                    <Modal.Title className="fw-bold">
                        {editandoId ? 'Editar Producto' : 'Nuevo Producto'}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <Form onSubmit={guardarProducto}>
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Nombre</Form.Label>
                                    <Form.Control name="nombre" value={formulario.nombre}
                                        onChange={manejarCambio} required
                                        placeholder="Nombre del producto"
                                        style={{ borderRadius: '10px' }} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Categoria</Form.Label>
                                    <Form.Select name="id_categoria" value={formulario.id_categoria}
                                        onChange={manejarCambio} required
                                        style={{ borderRadius: '10px' }}>
                                        <option value="">Selecciona una categoria</option>
                                        {categoriaOpciones.map(c => (
                                            <option key={c.id} value={c.id}>{c.nombre}</option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Precio (Bs.)</Form.Label>
                                    <Form.Control type="number" step="0.01" min="0"
                                        name="precio" value={formulario.precio}
                                        onChange={manejarCambio} required
                                        placeholder="0.00"
                                        style={{ borderRadius: '10px' }} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Stock</Form.Label>
                                    <Form.Control type="number" min="0"
                                        name="stock" value={formulario.stock}
                                        onChange={manejarCambio} required
                                        placeholder="0"
                                        style={{ borderRadius: '10px' }} />
                                </Form.Group>
                            </Col>
                            <Col md={12}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Imagen del producto</Form.Label>

                                    {/* Vista previa */}
                                    {formulario.imagen && (
                                        <div className="mb-2">
                                            <img
                                                src={formulario.imagen}
                                                alt="preview"
                                                style={{ height: '80px', borderRadius: '8px', objectFit: 'cover' }}
                                                onError={e => { e.target.style.display = 'none' }}
                                            />
                                        </div>
                                    )}

                                    {/* Zona de arrastre */}
                                    <div
                                        onDragOver={e => e.preventDefault()}
                                        onDrop={e => {
                                            e.preventDefault()
                                            const archivo = e.dataTransfer.files[0]
                                            if (archivo && archivo.type.startsWith('image/')) {
                                                const nombre = archivo.name.toLowerCase().replace(/\s+/g, '-')
                                                const ruta = `/imagenes/productos/${nombre}`
                                                setFormulario({ ...formulario, imagen: ruta })
                                                alert(`Imagen "${nombre}" detectada.\nCopia el archivo a:\npublic/imagenes/productos/`)
                                            }
                                        }}
                                        style={{
                                            border: '2px dashed #4361ee',
                                            borderRadius: '10px',
                                            padding: '20px',
                                            textAlign: 'center',
                                            backgroundColor: '#f8f9fa',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <p className="mb-1 small text-muted">Arrastra la imagen aqui</p>
                                        <small className="text-muted">O escribe la ruta manualmente abajo</small>
                                    </div>

                                    {/* Campo manual como respaldo */}
                                    <Form.Control
                                        className="mt-2"
                                        name="imagen"
                                        value={formulario.imagen}
                                        onChange={manejarCambio}
                                        placeholder="/imagenes/productos/nombre-producto.jpg"
                                        style={{ borderRadius: '10px' }}
                                    />
                                    <Form.Text className="text-muted">
                                        Asegurate de copiar el archivo a public/imagenes/productos/
                                    </Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={12}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold small">Descripcion</Form.Label>
                                    <Form.Control as="textarea" rows={3}
                                        name="descripcion" value={formulario.descripcion}
                                        onChange={manejarCambio}
                                        placeholder="Describe el producto..."
                                        style={{ borderRadius: '10px' }} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <div className="d-flex gap-2 justify-content-end mt-4">
                            <Button variant="outline-secondary"
                                onClick={() => setMostrarModal(false)}
                                style={{ borderRadius: '10px' }}>
                                Cancelar
                            </Button>
                            <Button type="submit" disabled={guardando}
                                style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px' }}>
                                {guardando
                                    ? <Spinner animation="border" size="sm" />
                                    : editandoId ? 'Guardar Cambios' : 'Crear Producto'
                                }
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>

            {/* Modal detalle pedido */}
            <Modal show={mostrarDetalle} onHide={() => setMostrarDetalle(false)} centered>
                <Modal.Header closeButton style={{ borderBottom: 'none' }}>
                    <Modal.Title className="fw-bold">
                        Pedido #{pedidoSelec?.id}
                        <Badge bg={colorEstado(pedidoSelec?.estado)} className="ms-2">
                            {pedidoSelec?.estado}
                        </Badge>
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <p className="text-muted small mb-3">
                        Cliente: <strong>{pedidoSelec?.cliente}</strong> —
                        Tipo: <strong>{pedidoSelec?.tipo}</strong>
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <Table size="sm" className="mb-3" style={{ minWidth: '400px' }}>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th className="text-center">Cant.</th>
                                    <th className="text-center">Precio</th>
                                    <th className="text-center">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {detallePedido.map((item, i) => (
                                    <tr key={i}>
                                        <td className="small">{item.nombre}</td>
                                        <td className="text-center">{item.cantidad}</td>
                                        <td className="text-center">Bs. {Number(item.precio_unit).toFixed(2)}</td>
                                        <td className="text-center fw-bold">
                                            Bs. {(item.cantidad * item.precio_unit).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                    <div className="d-flex justify-content-end mb-3">
                        <strong>Total: Bs. {Number(pedidoSelec?.total).toFixed(2)}</strong>
                    </div>
                    <p className="fw-semibold small mb-2">Cambiar estado:</p>
                    <div className="d-flex gap-2 flex-wrap">
                        <Button size="sm" variant="outline-warning"
                            onClick={() => cambiarEstado(pedidoSelec.id, 'pendiente')}
                            style={{ borderRadius: '8px' }}>
                            Pendiente
                        </Button>
                        <Button size="sm" variant="outline-success"
                            onClick={() => cambiarEstado(pedidoSelec.id, 'pagado')}
                            style={{ borderRadius: '8px' }}>
                            Pagado
                        </Button>
                        <Button size="sm" variant="outline-danger"
                            onClick={() => cambiarEstado(pedidoSelec.id, 'cancelado')}
                            style={{ borderRadius: '8px' }}>
                            Cancelado
                        </Button>
                    </div>
                </Modal.Body>
            </Modal>

        </div>
    )
}

export default Admin