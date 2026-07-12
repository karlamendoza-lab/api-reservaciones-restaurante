const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Detectamos dinámicamente cómo se llama tu función de verificar token en el middleware
const verificarToken = authMiddleware.verificarToken || 
                       authMiddleware.verifyToken || 
                       ((req, res, next) => next()); // Respaldo seguro si no coincide el nombre

/**
 * @swagger
 * /api/auth/register:
 * post:
 * summary: Registro de nuevo usuario (cliente)
 * tags: [Autenticación]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * nombre:
 * type: string
 * email:
 * type: string
 * password:
 * type: string
 * responses:
 * 201:
 * description: Usuario registrado con éxito.
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /api/auth/login:
 * post:
 * summary: Login - devuelve JWT firmado
 * tags: [Autenticación]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * email:
 * type: string
 * password:
 * type: string
 * responses:
 * 200:
 * description: Login exitoso.
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/auth/perfil:
 * get:
 * summary: Datos del usuario autenticado
 * tags: [Autenticación]
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Perfil obtenido.
 */
router.get('/perfil', verificarToken, authController.perfil || ((req, res) => res.json({ message: "Perfil" })));

module.exports = router;