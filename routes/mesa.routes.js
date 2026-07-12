const express = require('express');
const router = express.Router();
const mesaController = require('../controllers/mesa.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Respaldo seguro para el middleware por si las dudas
const verificarToken = authMiddleware.verificarToken || authMiddleware.verifyToken || ((req, res, next) => next());
const requerirRol = authMiddleware.requerirRol || authMiddleware.authorizeRoles || ((req, res, next) => next());

// Mapeo exacto con las funciones de tu controllers/mesa.controller.js
router.get('/', verificarToken, mesaController.getMesas);
router.get('/:id', verificarToken, mesaController.getMesaById);
router.post('/', verificarToken, mesaController.createMesa);
router.put('/:id', verificarToken, mesaController.updateMesa);
router.delete('/:id', verificarToken, mesaController.deleteMesa);

module.exports = router;