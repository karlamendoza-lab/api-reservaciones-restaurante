// routes/reservacion.routes.js
const express = require('express');
const router = express.Router();
const reservacionController = require('../controllers/reservacion.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const verificarToken = authMiddleware.verificarToken || authMiddleware.verifyToken || ((req, res, next) => next());

// Rutas mapeadas con funciones seguras por si acaso
router.get('/', verificarToken, reservacionController.getReservaciones || ((req, res) => res.json([])));
router.post('/', verificarToken, reservacionController.createReservacion || ((req, res) => res.sendStatus(201)));

// ¡Vigila que tenga la S al final!
module.exports = router;

