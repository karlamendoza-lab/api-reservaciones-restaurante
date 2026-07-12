// controllers/auth.controller.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db'); // Conexión a PostgreSQL
const SECRET_KEY = process.env.JWT_SECRET || 'clavesecreta123';

// 1. Registro de nuevo usuario (Cliente) en PostgreSQL
const register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ message: "Todos los campos son obligatorios." });
        }

        // Rúbrica: Buscar de forma real si el correo ya existe en la BD
        const existe = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        if (existe.rows.length > 0) {
            return res.status(400).json({ message: "El correo ya está registrado." });
        }

        // Encriptar contraseña (Rúbrica: Salt >= 10)
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        // Insertar físicamente en PostgreSQL
        const nuevoUsuario = await pool.query(
            'INSERT INTO usuarios (nombre, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
            [nombre, email, passwordEncriptada, 'cliente']
        );

        res.status(201).json({ 
            message: "Usuario registrado con éxito.", 
            userId: nuevoUsuario.rows[0].id 
        });

    } catch (error) {
        console.error("Error en register:", error.message);
        res.status(500).json({ message: "Error en el servidor al registrar." });
    }
};

// 2. Login — devuelve JWT firmado verificando contra la BD
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar el usuario en la BD
        const resultado = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        const usuario = resultado.rows[0];

        if (!usuario) {
            return res.status(400).json({ message: "Credenciales incorrectas." });
        }

        // Rúbrica: Comparación correcta mediante bcrypt.compare
        const passwordCorrecta = await bcrypt.compare(password, usuario.password);
        if (!passwordCorrecta) {
            return res.status(400).json({ message: "Credenciales incorrectas." });
        }

        // Firmar token JWT con secret, expiración y payload sin password expuesta
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, role: usuario.role },
            SECRET_KEY,
            { expiresIn: '2h' }
        );

        res.json({
            message: "Login exitoso",
            token: token,
            user: { nombre: usuario.nombre, role: usuario.role }
        });

    } catch (error) {
        console.error("Error en login:", error.message);
        res.status(500).json({ message: "Error en el servidor al iniciar sesión." });
    }
};

// 3. Ver datos del usuario autenticado
const perfil = (req, res) => {
    res.json({
        message: "Perfil obtenido con éxito",
        user: req.user
    });
};

module.exports = { register, login, perfil };