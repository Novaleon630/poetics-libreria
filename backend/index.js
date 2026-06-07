import express    from 'express'
import dotenv     from 'dotenv'

dotenv.config()

import configuracionCors from './src/configuracion/cors.js'
import rutaAuth          from './src/rutas/auth.rutas.js'
import rutaProductos     from './src/rutas/producto.rutas.js'
import rutaPedidos       from './src/rutas/pedido.rutas.js'
import rutaReporte       from './src/rutas/reporte.rutas.js'

const app = express()

app.use(configuracionCors)
app.use(express.json())

app.use('/api/auth',     rutaAuth)
app.use('/api/productos',rutaProductos)
app.use('/api/pedidos',  rutaPedidos)
app.use('/api/reporte',  rutaReporte)

app.get('/', (req, res) => {
    res.json({ ok: true, msg: 'Servidor POETICS funcionando' })
})

const puerto = process.env.PORT || 3001
app.listen(puerto, () => {
    console.log(`Servidor POETICS corriendo en http://localhost:${puerto}`)
})