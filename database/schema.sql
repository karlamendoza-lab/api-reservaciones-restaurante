-- Tablas con sintaxis PostgreSQL (SERIAL en lugar de AUTO_INCREMENT)
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'cliente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mesas (
    id SERIAL PRIMARY KEY,
    numero VARCHAR(50) UNIQUE NOT NULL,
    capacidad INTEGER NOT NULL,
    disponible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservaciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    mesa_id INTEGER REFERENCES mesas(id) ON DELETE CASCADE,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed de administrador (Contraseña 'admin123' hasheada con bcrypt salt 10)
INSERT INTO usuarios (nombre, email, password, role)
SELECT 'Admin Restaurante', 'admin@restaurante.com', '$2b$10$wKMXg88XbZ6V/F9OaOepIeM3YgK.f7S8hP3S4IEmhW71P/9NteLdG', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM usuarios WHERE email = 'admin@restaurante.com');

-- Seed de mesas iniciales
INSERT INTO mesas (numero, capacidad, disponible)
SELECT 'Mesa 1', 4, TRUE WHERE NOT EXISTS (SELECT 1 FROM mesas WHERE numero = 'Mesa 1');
INSERT INTO mesas (numero, capacidad, disponible)
SELECT 'Mesa 2', 2, TRUE WHERE NOT EXISTS (SELECT 1 FROM mesas WHERE numero = 'Mesa 2');