CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(20) DEFAULT 'cliente'
);

CREATE TABLE mesas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    numero VARCHAR(50),
    capacidad INT,
    estado VARCHAR(20) DEFAULT 'disponible'
);

CREATE TABLE reservaciones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuarioId INT,
    mesaId INT,
    fecha DATE,
    hora TIME,
    personas INT,
    estado VARCHAR(20) DEFAULT 'confirmada',
    FOREIGN KEY (usuarioId) REFERENCES usuarios(id),
    FOREIGN KEY (mesaId) REFERENCES mesas(id)
);

INSERT INTO usuarios (nombre, email, password, role) VALUES ('Admin', 'admin@restaurante.com', 'admin123', 'admin');
INSERT INTO mesas (numero, capacidad, estado) VALUES ('Mesa 1', 4, 'disponible'), ('Mesa 2', 2, 'disponible');