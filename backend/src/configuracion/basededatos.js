// Importamos dotenv para leer el archivo .env
import dotenv from 'dotenv';
dotenv.config();

// Importamos mysql2 para conectarnos a la base de datos
import mysql from 'mysql2/promise';

// Creamos el pool de conexiones usando los datos del .env
const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

export default conexion;