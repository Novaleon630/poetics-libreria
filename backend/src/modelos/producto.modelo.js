// Importamos la conexión a la base de datos
import conexion from '../configuracion/basededatos.js';

// ── OBTENER todos los productos activos ──────────────────
const obtenerTodos = async () => {
    const [filas] = await conexion.query(
        `SELECT p.*, c.nombre AS categoria
         FROM productos p
         LEFT JOIN categorias c ON p.id_categoria = c.id
         WHERE p.activo = 1`
    );
    return filas;
};

// ── OBTENER un producto por ID ───────────────────────────
const obtenerPorId = async (id) => {
    const [filas] = await conexion.query(
        `SELECT p.*, c.nombre AS categoria
         FROM productos p
         LEFT JOIN categorias c ON p.id_categoria = c.id
         WHERE p.id = ? AND p.activo = 1`,
        [id]
    );
    return filas[0]; // Retorna solo el primero
};

// ── CREAR un producto nuevo ──────────────────────────────
const crear = async (datos) => {
    const { nombre, descripcion, precio, stock, imagen, id_categoria } = datos;
    const [resultado] = await conexion.query(
        `INSERT INTO productos 
         (nombre, descripcion, precio, stock, imagen, id_categoria)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [nombre, descripcion, precio, stock, imagen, id_categoria]
    );
    return resultado;
};

// ── ACTUALIZAR un producto ───────────────────────────────
const actualizar = async (id, datos) => {
    const { nombre, descripcion, precio, stock, imagen, id_categoria } = datos;
    const [resultado] = await conexion.query(
        `UPDATE productos
         SET nombre=?, descripcion=?, precio=?, stock=?, imagen=?, id_categoria=?
         WHERE id = ?`,
        [nombre, descripcion, precio, stock, imagen, id_categoria, id]
    );
    return resultado;
};

// ── ELIMINACIÓN LÓGICA ───────────────────────────────────
// No borramos el registro, solo ponemos activo = 0
const eliminar = async (id) => {
    const [resultado] = await conexion.query(
        `UPDATE productos SET activo = 0 WHERE id = ?`,
        [id]
    );
    return resultado;
};

export default { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };