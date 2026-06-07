import PDFDocument from 'pdfkit'
import conexion from '../configuracion/basededatos.js'

const generarReportePedidos = async (req, res) => {
    try {
        // Obtenemos todos los pedidos con datos del cliente
        const [pedidos] = await conexion.query(
            `SELECT p.id, p.tipo, p.estado, p.total, p.creado_en,
                    u.nombre AS cliente, u.email
             FROM pedidos p
             JOIN usuarios u ON p.id_usuario = u.id
             ORDER BY p.creado_en DESC`
        )

        // Obtenemos resumen estadístico
        const [resumen] = await conexion.query(
            `SELECT
                COUNT(*)                                    AS total_pedidos,
                SUM(CASE WHEN estado='pagado'    THEN 1 ELSE 0 END) AS pagados,
                SUM(CASE WHEN estado='pendiente' THEN 1 ELSE 0 END) AS pendientes,
                SUM(CASE WHEN estado='cancelado' THEN 1 ELSE 0 END) AS cancelados,
                SUM(CASE WHEN estado='pagado'    THEN total ELSE 0 END) AS ingresos
             FROM pedidos`
        )

        // Creamos el documento PDF
        const doc = new PDFDocument({ margin: 50 })

        // Configuramos los headers para que el navegador lo descargue
        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Content-Disposition', 'attachment; filename=reporte-poetics.pdf')

        // Conectamos el PDF con la respuesta HTTP
        doc.pipe(res)

        // ── ENCABEZADO ────────────────────────────────────
        doc.fontSize(22).font('Helvetica-Bold')
            .text('POETICS - Libreria y Papeleria', { align: 'center' })

        doc.fontSize(12).font('Helvetica')
            .fillColor('#666666')
            .text('Reporte General de Pedidos', { align: 'center' })

        doc.moveDown(0.5)

        // Fecha de generación
        const fecha = new Date().toLocaleDateString('es-BO', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
        doc.fontSize(10).fillColor('#999999')
            .text(`Generado el: ${fecha}`, { align: 'center' })

        // Línea separadora
        doc.moveDown()
        doc.moveTo(50, doc.y).lineTo(545, doc.y)
            .strokeColor('#4361ee').lineWidth(2).stroke()
        doc.moveDown()

        // ── RESUMEN ESTADÍSTICO ───────────────────────────
        doc.fontSize(14).font('Helvetica-Bold').fillColor('#1a1a2e')
            .text('Resumen General')
        doc.moveDown(0.5)

        const r = resumen[0]
        const datosResumen = [
            ['Total de pedidos', r.total_pedidos],
            ['Pedidos pagados', r.pagados],
            ['Pedidos pendientes', r.pendientes],
            ['Pedidos cancelados', r.cancelados],
            ['Ingresos totales', `Bs. ${Number(r.ingresos || 0).toFixed(2)}`]
        ]

        datosResumen.forEach(([etiqueta, valor]) => {
            doc.fontSize(11).font('Helvetica').fillColor('#333333')
                .text(`${etiqueta}:`, 50, doc.y, { continued: true, width: 200 })
                .font('Helvetica-Bold').fillColor('#4361ee')
                .text(` ${valor}`)
        })

        doc.moveDown()
        doc.moveTo(50, doc.y).lineTo(545, doc.y)
            .strokeColor('#eeeeee').lineWidth(1).stroke()
        doc.moveDown()

        // ── TABLA DE PEDIDOS ──────────────────────────────
        doc.fontSize(14).font('Helvetica-Bold').fillColor('#1a1a2e')
            .text('Detalle de Pedidos')
        doc.moveDown(0.5)

        // Encabezado de la tabla
        const colX = [50, 80, 200, 290, 360, 450]
        doc.fontSize(9).font('Helvetica-Bold').fillColor('#ffffff')

        // Fondo del encabezado
        doc.rect(50, doc.y, 495, 20).fill('#4361ee')
        const yEncabezado = doc.y - 20 + 5

        doc.fillColor('#ffffff')
            .text('#', colX[0] + 2, yEncabezado)
            .text('Cliente', colX[1], yEncabezado)
            .text('Tipo', colX[2], yEncabezado)
            .text('Estado', colX[3], yEncabezado)
            .text('Total', colX[4], yEncabezado)
            .text('Fecha', colX[5], yEncabezado)

        doc.moveDown(0.3)

        // Filas de la tabla
        pedidos.forEach((pedido, index) => {
            // Color alternado de filas
            if (index % 2 === 0) {
                doc.rect(50, doc.y, 495, 18).fill('#f8f9fa')
            }

            const yFila = doc.y + 4
            const fecha = new Date(pedido.creado_en).toLocaleDateString('es-BO')

            doc.fontSize(8).font('Helvetica').fillColor('#333333')
                .text(String(pedido.id), colX[0] + 2, yFila)
                .text(pedido.cliente.substring(0, 18), colX[1], yFila)
                .text(pedido.tipo, colX[2], yFila)
                .text(pedido.estado, colX[3], yFila)
                .text(`Bs. ${Number(pedido.total).toFixed(2)}`, colX[4], yFila)
                .text(fecha, colX[5], yFila)

            doc.moveDown(0.6)

            // Nueva página si se acaba el espacio
            if (doc.y > 700) {
                doc.addPage()
            }
        })

        doc.moveDown()

        // ── PIE DE PÁGINA ─────────────────────────────────
        doc.moveTo(50, doc.y).lineTo(545, doc.y)
            .strokeColor('#4361ee').lineWidth(1).stroke()
        doc.moveDown(0.5)
        doc.fontSize(9).font('Helvetica').fillColor('#999999')
            .text('POETICS Libreria y Papeleria — Reporte generado automaticamente',
                { align: 'center' })

        // Cerramos el documento
        doc.end()

    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error al generar el reporte',
            error: error.message
        })
    }
}

export default { generarReportePedidos }