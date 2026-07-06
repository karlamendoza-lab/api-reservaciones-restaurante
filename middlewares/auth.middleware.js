const jwt = require('jsonwebtoken');
const SECRET_KEY = "clave_secreta_para_los_tokens"; 

// Middleware para verificar que el usuario tenga un Token JWT válido
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(403).json({ message: "Token no proporcionado. Acceso denegado." });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // Guardamos los datos del usuario logueado en la petición
        next(); // Permitimos continuar a la ruta
    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
};

// Middleware para autorizar accesos según el rol (admin o cliente)
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "No tienes los permisos necesarios para realizar esta acción." });
        }
        next();
    };
};

module.exports = { verifyToken, authorizeRoles, SECRET_KEY };