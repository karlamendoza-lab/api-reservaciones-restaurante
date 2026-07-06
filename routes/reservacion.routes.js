const express = require('express');
const router = express.Router();
const reservacionController = require('../controllers/reservacion.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Ambas rutas requieren que el usuario esté debidamente autenticado
router.get('/', verifyToken, reservacionController.getReservaciones);
router.post('/', verifyToken, reservacionController.createReservacion);

module.exports = router;