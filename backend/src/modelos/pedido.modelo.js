import conexion from '../configuracion/basededatos.js';

// ── CREAR pedido completo ────────────────────────────────
// Inserta el pedido y luego su detalle producto por producto
const crear = async (datos) => {
    const { id_usuario, tipo, productos } = datos;

    // Calculamos el total sumando precio * cantidad de cada producto
    const total = productos.reduce((suma, p) => suma + (p.precio_unit * p.cantidad), 0);

    // Insertamos el pedido principal
    const [resultado] = await conexion.query(
        `INSERT INTO pedidos (id_usuario, tipo, total) VALUES (?, ?, ?)`,
        [id_usuario, tipo || 'compra', total]
    );

    const id_pedido = resultado.insertId;

    // Insertamos cada producto del detalle
    for (const producto of productos) {
        await conexion.query(
            `INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unit)
             VALUES (?, ?, ?, ?)`,
            [id_pedido, producto.id_producto, producto.cantidad, producto.precio_unit]
        );
    }

    return { id_pedido, total };
};

// ── OBTENER pedidos de un usuario ────────────────────────
const obtenerPorUsuario = async (id_usuario) => {
    const [filas] = await conexion.query(
        `SELECT p.*, 
                COUNT(dp.id) AS cantidad_productos
         FROM pedidos p
         LEFT JOIN detalle_pedido dp ON p.id = dp.id_pedido
         WHERE p.id_usuario = ?
         GROUP BY p.id
         ORDER BY p.creado_en DESC`,
        [id_usuario]
    );
    return filas;
};

// ── OBTENER detalle de un pedido ─────────────────────────
const obtenerDetalle = async (id_pedido) => {
    const [filas] = await conexion.query(
        `SELECT dp.*, pr.nombre, pr.imagen
         FROM detalle_pedido dp
         JOIN productos pr ON dp.id_producto = pr.id
         WHERE dp.id_pedido = ?`,
        [id_pedido]
    );
    return filas;
};

// ── OBTENER todos los pedidos (solo admin) ───────────────
const obtenerTodos = async () => {
    const [filas] = await conexion.query(
        `SELECT p.*, u.nombre AS cliente, u.email
         FROM pedidos p
         JOIN usuarios u ON p.id_usuario = u.id
         ORDER BY p.creado_en DESC`
    );
    return filas;
};

// ── ACTUALIZAR estado del pedido ─────────────────────────
const actualizarEstado = async (id, estado) => {
    const [resultado] = await conexion.query(
        `UPDATE pedidos SET estado = ? WHERE id = ?`,
        [estado, id]
    );
    return resultado;
};

export default { crear, obtenerPorUsuario, obtenerDetalle, obtenerTodos, actualizarEstado };