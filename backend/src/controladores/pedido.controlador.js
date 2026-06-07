import PedidoModelo from '../modelos/pedido.modelo.js';
import { validationResult } from 'express-validator';

// ── CREAR pedido ─────────────────────────────────────────
const crear = async (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ ok: false, errores: errores.array() });
    }

    try {
        // El id_usuario lo tomamos del token JWT, no del body
        // Así el cliente no puede hacer pedidos a nombre de otro
        const id_usuario = req.usuario.id;
        const { tipo, productos } = req.body;

        const resultado = await PedidoModelo.crear({ id_usuario, tipo, productos });

        res.status(201).json({
            ok:  true,
            msg: 'Pedido creado exitosamente',
            datos: resultado
        });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al crear pedido', error: error.message });
    }
};

// ── MIS PEDIDOS (cliente ve solo los suyos) ──────────────
const misPedidos = async (req, res) => {
    try {
        const pedidos = await PedidoModelo.obtenerPorUsuario(req.usuario.id);
        res.json({ ok: true, datos: pedidos });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener pedidos', error: error.message });
    }
};

// ── DETALLE de un pedido ─────────────────────────────────
const obtenerDetalle = async (req, res) => {
    try {
        const detalle = await PedidoModelo.obtenerDetalle(req.params.id);
        res.json({ ok: true, datos: detalle });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener detalle', error: error.message });
    }
};

// ── TODOS los pedidos (solo admin) ───────────────────────
const obtenerTodos = async (req, res) => {
    try {
        const pedidos = await PedidoModelo.obtenerTodos();
        res.json({ ok: true, datos: pedidos });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener pedidos', error: error.message });
    }
};

// ── ACTUALIZAR estado (solo admin) ───────────────────────
const actualizarEstado = async (req, res) => {
    try {
        const { estado } = req.body;
        const estadosValidos = ['pendiente', 'pagado', 'cancelado'];

        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({ ok: false, msg: 'Estado no válido' });
        }

        await PedidoModelo.actualizarEstado(req.params.id, estado);
        res.json({ ok: true, msg: 'Estado actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al actualizar estado', error: error.message });
    }
};

export default { crear, misPedidos, obtenerDetalle, obtenerTodos, actualizarEstado };