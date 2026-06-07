// Importamos Router de express
import { Router } from 'express';
const enrutador = Router();

// Importamos el controlador de autenticación
import AuthControlador from '../controladores/auth.controlador.js';

// Importamos check para validaciones
import { check } from 'express-validator';

// Importamos el middleware de verificación de token
import jwtConfig from '../configuracion/jwt.js';

// Validaciones para el registro
const validarRegistro = [
    check('nombre',   'El nombre es obligatorio').notEmpty(),
    check('email',    'Debe ser un email válido').isEmail(),
    check('password', 'La contraseña debe tener mínimo 6 caracteres').isLength({ min: 6 })
];

// Validaciones para el login
const validarLogin = [
    check('email',    'Debe ser un email válido').isEmail(),
    check('password', 'La contraseña es obligatoria').notEmpty()
];

// ── RUTAS ────────────────────────────────────────────────
// POST  /api/auth/registro  → crear cuenta (pública)
// POST  /api/auth/login     → iniciar sesión (pública)
// POST  /api/auth/logout    → cerrar sesión (protegida)

enrutador.post('/registro', validarRegistro, AuthControlador.registro);
enrutador.post('/login',    validarLogin,    AuthControlador.login);
enrutador.post('/logout',   jwtConfig.verificarToken, AuthControlador.logout);

export default enrutador;