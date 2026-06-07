import { Bar, Pie } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement,
    Title, Tooltip, Legend, ArcElement
} from 'chart.js'
import { Row, Col, Card } from 'react-bootstrap'
import { FaShoppingBag, FaMoneyBillWave, FaBox, FaBookmark } from 'react-icons/fa'

// Registramos los componentes de Chart.js que vamos a usar
ChartJS.register(
    CategoryScale, LinearScale, BarElement,
    Title, Tooltip, Legend, ArcElement
)

const COLORES = ['#4361ee', '#7209b7', '#f72585', '#4cc9f0', '#3a0ca3']

function Grafico({ pedidos = [], productos = [] }) {

    // ── Productos más vendidos (top 6) ───────────────────
    const top6 = productos
        .map(p => ({
            nombre:   p.nombre.length > 15 ? p.nombre.substring(0, 15) + '...' : p.nombre,
            vendidos: Math.max(0, 200 - p.stock)
        }))
        .sort((a, b) => b.vendidos - a.vendidos)
        .slice(0, 6)

    const datosBarras = {
        labels: top6.map(p => p.nombre),
        datasets: [{
            label:           'Unidades vendidas',
            data:            top6.map(p => p.vendidos),
            backgroundColor: '#4361ee',
            borderRadius:    8,
            borderSkipped:   false,
        }]
    }

    const opcionesBarras = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: ctx => `${ctx.parsed.y} unidades`
                }
            }
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { color: '#f0f0f0' } }
        }
    }

    // ── Productos por categoría ──────────────────────────
    const ventasPorCategoria = {}
    productos.forEach(p => {
        if (!ventasPorCategoria[p.categoria]) {
            ventasPorCategoria[p.categoria] = 0
        }
        ventasPorCategoria[p.categoria]++
    })

    const datosTorta = {
        labels: Object.keys(ventasPorCategoria),
        datasets: [{
            data:            Object.values(ventasPorCategoria),
            backgroundColor: COLORES,
            borderWidth:     2,
            borderColor:     '#ffffff'
        }]
    }

    const opcionesTorta = {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' },
            tooltip: {
                callbacks: {
                    label: ctx => ` ${ctx.label}: ${ctx.parsed} productos`
                }
            }
        }
    }

    // ── Resumen general ──────────────────────────────────
    const totalPagados   = pedidos.filter(p => p.estado === 'pagado').length
    const totalReservas  = pedidos.filter(p => p.tipo   === 'reserva').length
    const totalPendiente = pedidos.filter(p => p.estado === 'pendiente').length
    const ingresoTotal   = pedidos
        .filter(p => p.estado === 'pagado')
        .reduce((suma, p) => suma + Number(p.total), 0)

    const resumen = [
        { titulo: 'Pedidos Pagados',  valor: totalPagados,                    icono: <FaShoppingBag  />, color: '#4361ee' },
        { titulo: 'Ingresos Totales', valor: `Bs. ${ingresoTotal.toFixed(2)}`, icono: <FaMoneyBillWave />, color: '#28a745' },
        { titulo: 'Reservas',         valor: totalReservas,                   icono: <FaBookmark     />, color: '#7209b7' },
        { titulo: 'Pendientes',       valor: totalPendiente,                  icono: <FaBox          />, color: '#f72585' },
    ]

    return (
        <div>
            {/* Tarjetas de resumen */}
            <Row className="g-3 mb-4">
                {resumen.map((item, i) => (
                    <Col key={i} xs={6} md={3}>
                        <Card className="border-0 shadow-sm text-center" style={{ borderRadius: '14px' }}>
                            <Card.Body className="py-3">
                                <div className="mx-auto mb-2 d-flex align-items-center justify-content-center"
                                    style={{
                                        width: '48px', height: '48px',
                                        borderRadius: '50%',
                                        backgroundColor: item.color + '18',
                                        color: item.color,
                                        fontSize: '20px'
                                    }}>
                                    {item.icono}
                                </div>
                                <h4 className="fw-bold mb-0">{item.valor}</h4>
                                <small className="text-muted">{item.titulo}</small>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Gráficos */}
            <Row className="g-4">
                <Col md={7}>
                    <Card className="border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                        <Card.Body className="p-4">
                            <h6 className="fw-bold mb-4">Productos mas vendidos</h6>
                            <Bar data={datosBarras} options={opcionesBarras} />
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={5}>
                    <Card className="border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                        <Card.Body className="p-4">
                            <h6 className="fw-bold mb-4">Productos por categoria</h6>
                            <Pie data={datosTorta} options={opcionesTorta} />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    )
}

export default Grafico