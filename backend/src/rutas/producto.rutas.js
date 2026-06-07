// Importamos express para crear el enrutador
import { Router } from 'express';
const enrutador = Router();

// Importamos el controlador
import ProductoControlador from '../controladores/producto.controlador.js';

// Importamos check de express-validator para validar campos
import { check } from 'express-validator';

// Validaciones reutilizables para crear/actualizar producto
const validarProducto = [
    check('nombre',       'El nombre es obligatorio').notEmpty(),
    check('precio',       'El precio debe ser un número mayor a 0').isFloat({ min: 0.01 }),
    check('stock',        'El stock debe ser un número entero').isInt({ min: 0 }),
    check('id_categoria', 'La categoría es obligatoria').notEmpty()
];

// ── RUTAS ────────────────────────────────────────────────
// GET    /api/productos        → obtener todos
// GET    /api/productos/:id    → obtener uno por ID
// POST   /api/productos        → crear nuevo
// PUT    /api/productos/:id    → actualizar
// DELETE /api/productos/:id    → eliminación lógica

enrutador.get(   '/',    ProductoControlador.obtenerTodos);
enrutador.get(   '/:id', ProductoControlador.obtenerPorId);
enrutador.post(  '/',    validarProducto, ProductoControlador.crear);
enrutador.put(   '/:id', validarProducto, ProductoControlador.actualizar);
enrutador.delete('/:id', ProductoControlador.eliminar);

export default enrutador;