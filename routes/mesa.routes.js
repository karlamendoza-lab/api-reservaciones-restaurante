const express = require('express');
const router = express.Router();
const mesaController = require('../controllers/mesa.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');

// Ruta para listar mesas: cualquier usuario logueado puede verlas
router.get('/', verifyToken, mesaController.getMesas);

// Ruta para crear mesa: Solo administradores pueden agregar mesas
router.post('/', verifyToken, authorizeRoles('admin'), mesaController.createMesa);

module.exports = router;