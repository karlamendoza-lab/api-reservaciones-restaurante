const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');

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
 * responses:
 * 200:
 * description: Perfil obtenido.
 */
router.get('/perfil', verifyToken, authorizeRoles('cliente'), authController.getPerfil);

module.exports = router;