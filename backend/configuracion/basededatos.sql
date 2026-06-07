-- ============================================
-- BASE DE DATOS: POETICS
-- ============================================
CREATE DATABASE IF NOT EXISTS poetics_db;
USE poetics_db;

-- ============================================
-- TABLA: categorias
-- Guarda los tipos de productos de la librería
-- ============================================
CREATE TABLE categorias (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    activo      TINYINT(1) DEFAULT 1,
    creado_en   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLA: productos
-- Catálogo principal de POETICS
-- activo = 0 significa eliminación lógica
-- ============================================
CREATE TABLE productos (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    nombre       VARCHAR(150) NOT NULL,
    descripcion  TEXT,
    precio       DECIMAL(10,2) NOT NULL,
    stock        INT DEFAULT 0,
    imagen       VARCHAR(255),
    id_categoria INT,
    activo       TINYINT(1) DEFAULT 1,
    creado_en    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id)
);

-- ============================================
-- TABLA: usuarios
-- Clientes y administradores del sistema
-- la contraseña se guarda encriptada con bcrypt
-- ============================================
CREATE TABLE usuarios (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    rol         ENUM('admin','cliente') DEFAULT 'cliente',
    activo      TINYINT(1) DEFAULT 1,
    creado_en   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario  INT NOT NULL,
    tipo        ENUM('compra','reserva') DEFAULT 'compra',
    estado      ENUM('pendiente','pagado','cancelado') DEFAULT 'pendiente',
    total       DECIMAL(10,2) DEFAULT 0,
    creado_en   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

CREATE TABLE detalle_pedido (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido   INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad    INT NOT NULL,
    precio_unit DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_pedido)   REFERENCES pedidos(id),
    FOREIGN KEY (id_producto) REFERENCES productos(id)
);
CREATE TABLE logs_acceso (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    ip         VARCHAR(45),
    evento     ENUM('ingreso','salida') NOT NULL,
    browser    VARCHAR(255),
    fecha_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);
INSERT INTO categorias (nombre, descripcion) VALUES
('Escolar',       'Útiles y materiales para estudiantes'),
('Oficina',       'Productos para uso en oficinas'),
('Universidad',   'Material especializado universitario'),
('Arte',          'Materiales de dibujo y pintura'),
('Tecnología',    'Accesorios tecnológicos para estudio');


INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria) VALUES
('Cuaderno universitario 100 hojas', 'Cuaderno rayado tapa dura',     12.50,  50, 1),
('Lapicero azul Faber Castell',      'Lapicero punta fina 0.5mm',      2.00, 200, 1),
('Resma de papel A4',                '500 hojas blancas 75g',          35.00,  30, 2),
('Calculadora científica Casio',     'Modelo fx-991, 417 funciones',  120.00,  15, 3),
('Set de colores 24 unidades',       'Colores de madera marca Maped',  25.00,  40, 4),
('Mouse inalámbrico',                'Mouse USB 2.4GHz ergonómico',    45.00,  20, 5),
('Mochila escolar resistente',       'Mochila 30L con porta laptop',   85.00,  25, 1),
('Tijera escolar punta roma',        'Acero inoxidable 6 pulgadas',     8.00, 100, 1);