// Importamos bcryptjs para encriptar contraseñas
import bcrypt from 'bcryptjs';

// Importamos el modelo de usuario
import UsuarioModelo from '../modelos/usuario.modelo.js';

// Importamos la función para generar el token
import jwtConfig from '../configuracion/jwt.js';

// Importamos validationResult para revisar errores de express-validator
import { validationResult } from 'express-validator';

// ── REGISTRO ─────────────────────────────────────────────
const registro = async (req, res) => {
    // Revisamos errores de validación
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ ok: false, errores: errores.array() });
    }

    try {
        const { nombre, email, password, rol } = req.body;

        // Verificamos que el email no esté ya registrado
        const usuarioExiste = await UsuarioModelo.buscarPorEmail(email);
        if (usuarioExiste) {
            return res.status(400).json({ ok: false, msg: 'El email ya está registrado' });
        }

        // Encriptamos la contraseña con bcrypt
        // El número 10 es el "salt rounds" — cuántas veces procesa el hash
        // Más alto = más seguro pero más lento. 10 es el estándar.
        const passwordEncriptada = await bcrypt.hash(password, 10);

        // Creamos el usuario con la contraseña encriptada
        await UsuarioModelo.crear({ nombre, email, password: passwordEncriptada, rol });

        res.status(201).json({ ok: true, msg: 'Usuario registrado exitosamente' });

    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al registrar usuario', error: error.message });
    }
};

// ── LOGIN ─────────────────────────────────────────────────
const login = async (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ ok: false, errores: errores.array() });
    }

    try {
        const { email, password } = req.body;

        // Buscamos el usuario por email
        const usuario = await UsuarioModelo.buscarPorEmail(email);
        if (!usuario) {
            return res.status(401).json({ ok: false, msg: 'Credenciales incorrectas' });
        }

        // Comparamos la contraseña ingresada con el hash guardado en BD
        // bcrypt.compare hace esto sin desencriptar — es magia del algoritmo
        const passwordValida = await bcrypt.compare(password, usuario.password);
        if (!passwordValida) {
            return res.status(401).json({ ok: false, msg: 'Credenciales incorrectas' });
        }

        // Generamos el token JWT con los datos del usuario
        const token = jwtConfig.generarToken(usuario);

        // Registramos el log de ingreso (requisito 11 del docente)
        await UsuarioModelo.registrarLog({
            id_usuario: usuario.id,
            ip:         req.ip,
            evento:     'ingreso',
            browser:    req.headers['user-agent']
        });

        // Respondemos con el token y datos básicos del usuario
        res.json({
            ok: true,
            msg: 'Login exitoso',
            token,
            usuario: {
                id:     usuario.id,
                nombre: usuario.nombre,
                email:  usuario.email,
                rol:    usuario.rol
            }
        });

    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al iniciar sesión', error: error.message });
    }
};

// ── LOGOUT ───────────────────────────────────────────────
// Registra el log de salida (requisito 11 del docente)
const logout = async (req, res) => {
    try {
        await UsuarioModelo.registrarLog({
            id_usuario: req.usuario.id,
            ip:         req.ip,
            evento:     'salida',
            browser:    req.headers['user-agent']
        });
        res.json({ ok: true, msg: 'Sesión cerrada correctamente' });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al cerrar sesión', error: error.message });
    }
};

export default { registro, login, logout };