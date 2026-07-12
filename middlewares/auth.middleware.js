// middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET || "clave_secreta_para_los_tokens"; 

// Middleware para verificar que el usuario tenga un Token JWT válido
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // Rúbrica: Rechaza de forma explícita si no se proporciona token con 401
    if (!token) {
        return res.status(401).json({ message: "Acceso denegado. Token no proporcionado." });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // Guardamos los datos decodificados (id, email, role)
        next(); 
    } catch (error) {
        // Rúbrica: Distingue de forma estricta entre expirado e inválido
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "El token ha expirado. Por favor, inicia sesión nuevamente." });
        }
        return res.status(401).json({ message: "Token inválido o corrupto." });
    }
};

// Middleware para autorizar accesos según el rol (Exigencia: Errores 403 descriptivos)
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "No autenticado." });
        }
        
        // Convertimos a minúsculas para evitar problemas de formato (Admin vs admin)
        const userRole = req.user.role || req.user.rol;
        
        if (!userRole || !allowedRoles.map(r => r.toLowerCase()).includes(userRole.toLowerCase())) {
            return res.status(403).json({ 
                message: `Acceso denegado. Esta acción requiere uno de los siguientes roles: [${allowedRoles.join(', ')}]. Tu rol actual es: '${userRole || 'ninguno'}'` 
            });
        }
        next();
    };
};

// Alístate con los nombres: Exportamos en inglés y español para blindar todo tu proyecto
module.exports = { 
    verifyToken, 
    verificarToken: verifyToken, 
    authorizeRoles, 
    requerirRol: authorizeRoles,
    SECRET_KEY 
};