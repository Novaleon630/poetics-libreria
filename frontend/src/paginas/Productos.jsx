import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Form, InputGroup, Badge, Spinner } from 'react-bootstrap'
import { FaSearch, FaShoppingCart, FaFilter } from 'react-icons/fa'
import ProductosServicio from '../servicios/productos.servicio.js'
import { useAuth } from '../contexto/AuthContexto.jsx'
import { useNavigate } from 'react-router-dom'

const categorias = ['Todos', 'Escolar', 'Oficina', 'Universidad', 'Arte', 'Tecnologia']

function Productos() {
    const [productos, setProductos] = useState([])
    const [filtrados, setFiltrados] = useState([])
    const [busqueda, setBusqueda] = useState('')
    const [categoria, setCategoria] = useState('Todos')
    const [cargando, setCargando] = useState(true)
    const { usuario } = useAuth()
    const navegar = useNavigate()

    useEffect(() => {
        ProductosServicio.obtenerTodos()
            .then(res => {
                setProductos(res.datos)
                setFiltrados(res.datos)
            })
            .finally(() => setCargando(false))
    }, [])

    // Filtrar por búsqueda y categoría
    useEffect(() => {
        let resultado = productos
        if (categoria !== 'Todos') {
            resultado = resultado.filter(p =>
                p.categoria?.toLowerCase() === categoria.toLowerCase()
            )
        }
        if (busqueda) {
            resultado = resultado.filter(p =>
                p.nombre.toLowerCase().includes(busqueda.toLowerCase())
            )
        }
        setFiltrados(resultado)
    }, [busqueda, categoria, productos])

    const agregarAlCarrito = (producto) => {
        if (!usuario) return navegar('/login')
        const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
        const existe = carrito.find(p => p.id === producto.id)
        if (existe) {
            existe.cantidad++
        } else {
            carrito.push({ ...producto, cantidad: 1 })
        }
        localStorage.setItem('carrito', JSON.stringify(carrito))
        alert(`"${producto.nombre}" agregado al carrito`)
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>

            {/* Encabezado de la página */}
            <div style={{ backgroundColor: '#1a1a2e', padding: '50px 0' }}>
                <Container className="text-center">
                    <h1 className="fw-bold text-white">Nuestro Catalogo</h1>
                    <p className="text-white-50">Explora todos nuestros productos disponibles</p>
                </Container>
            </div>

            <Container className="py-5">

                {/* Buscador y filtro */}
                <Row className="mb-4 g-3 align-items-center">
                    <Col md={6}>
                        <InputGroup>
                            <InputGroup.Text style={{ backgroundColor: '#4361ee', border: 'none' }}>
                                <FaSearch color="white" />
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Buscar producto..."
                                value={busqueda}
                                onChange={e => setBusqueda(e.target.value)}
                                style={{ borderRadius: '0 10px 10px 0', padding: '12px' }}
                            />
                        </InputGroup>
                    </Col>
                    <Col md={6}>
                        <InputGroup>
                            <InputGroup.Text style={{ backgroundColor: '#7209b7', border: 'none' }}>
                                <FaFilter color="white" />
                            </InputGroup.Text>
                            <Form.Select
                                value={categoria}
                                onChange={e => setCategoria(e.target.value)}
                                style={{ borderRadius: '0 10px 10px 0', padding: '12px' }}
                            >
                                {categorias.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </Form.Select>
                        </InputGroup>
                    </Col>
                </Row>

                {/* Contador de resultados */}
                <p className="text-muted mb-4">
                    Mostrando <strong>{filtrados.length}</strong> productos
                </p>

                {/* Grid de productos */}
                {cargando ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" style={{ color: '#4361ee' }} />
                        <p className="mt-3 text-muted">Cargando productos...</p>
                    </div>
                ) : (
                    <Row className="g-4">
                        {filtrados.map(producto => (
                            <Col key={producto.id} xs={12} sm={6} md={4} lg={3}>
                                <Card
                                    className="card-producto border-0 shadow-sm h-100"
                                    style={{ borderRadius: '16px', overflow: 'hidden' }}
                                >
                                    <div style={{ height: '180px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
                                        <img
                                            src={producto.imagen}
                                            alt={producto.nombre}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            onError={e => { e.target.src = '/imagenes/logo.png' }}
                                        />
                                    </div>
                                    <Card.Body className="p-3 d-flex flex-column">
                                        <Badge
                                            className="mb-2 align-self-start"
                                            style={{
                                                backgroundColor: '#4361ee',
                                                color: 'white',
                                                borderRadius: '20px',
                                                padding: '5px 12px',
                                                fontSize: '0.75rem',
                                                fontWeight: '500'
                                            }}
                                        >
                                            {producto.categoria}
                                        </Badge>
                                        <Card.Title className="fw-bold fs-6">{producto.nombre}</Card.Title>
                                        <p className="text-muted small flex-grow-1">{producto.descripcion}</p>
                                        <div className="d-flex justify-content-between align-items-center mt-2">
                                            <span className="fw-bold" style={{ color: '#4361ee', fontSize: '1.1rem' }}>
                                                Bs. {producto.precio}
                                            </span>
                                            <small className="text-muted">Stock: {producto.stock}</small>
                                        </div>
                                        <Button
                                            className="w-100 mt-3 btn-poetics"
                                            style={{ backgroundColor: '#4361ee', border: 'none', borderRadius: '10px' }}
                                            onClick={() => agregarAlCarrito(producto)}
                                        >
                                            <FaShoppingCart className="me-2" />
                                            Agregar al Carrito
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}

                {!cargando && filtrados.length === 0 && (
                    <div className="text-center py-5">
                        <p className="text-muted fs-5">No se encontraron productos</p>
                    </div>
                )}
            </Container>
        </div>
    )
}

export default Productos