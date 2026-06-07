import { Router } from 'express';
const enrutador = Router();

import PedidoControlador from '../controladores/pedido.controlador.js';
import jwtConfig from '../configuracion/jwt.js';
import { check } from 'express-validator';

// Validación para crear pedido
const validarPedido = [
    check('productos',           'Los productos son obligatorios').isArray({ min: 1 }),
    check('productos.*.id_producto', 'Cada producto debe tener id').notEmpty(),
    check('productos.*.cantidad',    'La cantidad debe ser mayor a 0').isInt({ min: 1 }),
    check('productos.*.precio_unit', 'El precio unitario es obligatorio').isFloat({ min: 0.01 })
];

// ── RUTAS ────────────────────────────────────────────────
// Todas protegidas con token

// Cliente
// POST   /api/pedidos          → crear pedido
// GET    /api/pedidos/mis      → ver mis pedidos
// GET    /api/pedidos/:id      → ver detalle de un pedido

// Admin
// GET    /api/pedidos          → ver todos los pedidos
// PATCH  /api/pedidos/:id      → cambiar estado

enrutador.post('/',
    jwtConfig.verificarToken,
    validarPedido,
    PedidoControlador.crear
);

enrutador.get('/mis',
    jwtConfig.verificarToken,
    PedidoControlador.misPedidos
);

enrutador.get('/:id',
    jwtConfig.verificarToken,
    PedidoControlador.obtenerDetalle
);

enrutador.get('/',
    jwtConfig.verificarToken,
    jwtConfig.soloAdmin,
    PedidoControlador.obtenerTodos
);

enrutador.patch('/:id',
    jwtConfig.verificarToken,
    jwtConfig.soloAdmin,
    PedidoControlador.actualizarEstado
);

export default enrutador;