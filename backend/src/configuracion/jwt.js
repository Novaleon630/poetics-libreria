// Importamos jsonwebtoken
import jwt from 'jsonwebtoken';

// Importamos dotenv para leer la clave secreta del .env
import dotenv from 'dotenv';
dotenv.config();

// ── GENERAR TOKEN ────────────────────────────────────────
// Recibe los datos del usuario y devuelve un token firmado
const generarToken = (usuario) => {
    return jwt.sign(
        {
            id: usuario.id,
            rol: usuario.rol
        },
        process.env.JWT_SECRETO,   // Clave secreta del .env
        { expiresIn: '8h' }        // El token dura 8 horas
    );
};

// ── VERIFICAR TOKEN ──────────────────────────────────────
// Middleware que protege las rutas privadas
// Si el token es válido, deja pasar. Si no, bloquea.
const verificarToken = (req, res, next) => {
    // El token viene en el header: Authorization: Bearer <token>
    const cabecera = req.headers['authorization'];

    if (!cabecera) {
        return res.status(401).json({ ok: false, msg: 'Acceso denegado, token requerido' });
    }

    // Separamos "Bearer" del token real
    const token = cabecera.split(' ')[1];

    try {
        // Verificamos y decodificamos el token
        const decodificado = jwt.verify(token, process.env.JWT_SECRETO);
        req.usuario = decodificado; // Guardamos los datos en req para usarlos después
        next();                     // Dejamos pasar a la siguiente función
    } catch (error) {
        res.status(401).json({ ok: false, msg: 'Token inválido o expirado' });
    }
};

// ── VERIFICAR ROL ADMIN ──────────────────────────────────
// Middleware que solo deja pasar a administradores
const soloAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({ ok: false, msg: 'Acceso denegado, se requiere rol admin' });
    }
    next();
};

export default { generarToken, verificarToken, soloAdmin };