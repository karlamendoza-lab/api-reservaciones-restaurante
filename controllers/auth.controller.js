const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { SECRET_KEY } = require('../middlewares/auth.middleware');

// Base de datos simulada en memoria para usuarios
const usuarios = [
    {
        id: 1,
        nombre: "Admin Restaurante",
        email: "admin@restaurante.com",
        password: "", // Se llenará abajo con la clave encriptada
        role: "admin"
    }
];

// Encriptamos la contraseña del administrador por defecto para pruebas ("admin123")
bcrypt.hash("admin123", 10).then(hash => usuarios[0].password = hash);

// 1. Registro de nuevo usuario (Cliente)
const register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ message: "Todos los campos son obligatorios." });
        }

        const existe = usuarios.find(u => u.email === email);
        if (existe) {
            return res.status(400).json({ message: "El correo ya está registrado." });
        }

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        const nuevoUsuario = {
            id: usuarios.length + 1,
            nombre,
            email,
            role: "cliente", // Por defecto se registran como clientes
            password: passwordEncriptada
        };

        usuarios.push(nuevoUsuario);
        res.status(201).json({ message: "Usuario registrado con éxito.", userId: nuevoUsuario.id });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor al registrar." });
    }
};

// 2. Login — devuelve JWT firmado
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const usuario = usuarios.find(u => u.email === email);
        if (!usuario) {
            return res.status(400).json({ message: "Credenciales incorrectas." });
        }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password);
        if (!passwordCorrecta) {
            return res.status(400).json({ message: "Credenciales incorrectas." });
        }

        // Firmar token JWT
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
        res.status(500).json({ message: "Error en el servidor al iniciar sesión." });
    }
};

// 3. Ver datos del usuario autenticado
const getPerfil = (req, res) => {
    res.json({
        message: "Perfil obtenido con éxito",
        user: req.user
    });
};

module.exports = { register, login, getPerfil };