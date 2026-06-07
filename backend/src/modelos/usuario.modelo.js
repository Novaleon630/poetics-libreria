// Importamos la conexión a la base de datos
import conexion from '../configuracion/basededatos.js';

// ── BUSCAR usuario por email ─────────────────────────────
// Se usa en el login para verificar si el usuario existe
const buscarPorEmail = async (email) => {
    const [filas] = await conexion.query(
        `SELECT * FROM usuarios WHERE email = ? AND activo = 1`,
        [email]
    );
    return filas[0];
};

// ── CREAR usuario nuevo ──────────────────────────────────
// La contraseña que llega aquí ya viene encriptada con bcrypt
const crear = async (datos) => {
    const { nombre, email, password, rol } = datos;
    const [resultado] = await conexion.query(
        `INSERT INTO usuarios (nombre, email, password, rol)
         VALUES (?, ?, ?, ?)`,
        [nombre, email, password, rol || 'cliente']
    );
    return resultado;
};

// ── REGISTRAR log de acceso ──────────────────────────────
// Guarda quién entró o salió, desde qué IP y navegador
// Esto cumple el requisito 11 del docente
const registrarLog = async (datos) => {
    const { id_usuario, ip, evento, browser } = datos;
    await conexion.query(
        `INSERT INTO logs_acceso (id_usuario, ip, evento, browser)
         VALUES (?, ?, ?, ?)`,
        [id_usuario, ip, evento, browser]
    );
};

export default { buscarPorEmail, crear, registrarLog };