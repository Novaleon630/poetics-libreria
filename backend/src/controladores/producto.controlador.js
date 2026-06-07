// Importamos el modelo de productos
import ProductoModelo from '../modelos/producto.modelo.js';
import { validationResult } from 'express-validator';

// ── GET todos los productos ──────────────────────────────
const obtenerTodos = async (req, res) => {
    try {
        const productos = await ProductoModelo.obtenerTodos();
        res.json({ ok: true, datos: productos });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener productos', error: error.message });
    }
};

// ── GET producto por ID ──────────────────────────────────
const obtenerPorId = async (req, res) => {
    try {
        const producto = await ProductoModelo.obtenerPorId(req.params.id);
        if (!producto) {
            return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });
        }
        res.json({ ok: true, datos: producto });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener producto', error: error.message });
    }
};

// ── POST crear producto ──────────────────────────────────
const crear = async (req, res) => {
    // Revisamos si hay errores de validación (express-validator)
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ ok: false, errores: errores.array() });
    }
    try {
        const resultado = await ProductoModelo.crear(req.body);
        res.status(201).json({ ok: true, msg: 'Producto creado exitosamente', id: resultado.insertId });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al crear producto', error: error.message });
    }
};

// ── PUT actualizar producto ──────────────────────────────
const actualizar = async (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ ok: false, errores: errores.array() });
    }
    try {
        const resultado = await ProductoModelo.actualizar(req.params.id, req.body);
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });
        }
        res.json({ ok: true, msg: 'Producto actualizado exitosamente' });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al actualizar producto', error: error.message });
    }
};

// ── DELETE eliminación lógica ────────────────────────────
const eliminar = async (req, res) => {
    try {
        const resultado = await ProductoModelo.eliminar(req.params.id);
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });
        }
        res.json({ ok: true, msg: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al eliminar producto', error: error.message });
    }
};

export default { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };