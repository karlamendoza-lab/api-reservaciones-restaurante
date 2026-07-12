// controllers/reservacion.controller.js
const pool = require('../config/db');

// 1. Obtener todas las reservaciones
const getReservaciones = async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM reservaciones ORDER BY fecha DESC, hora DESC');
        res.status(200).json({
            message: "Reservaciones obtenidas con éxito.",
            reservaciones: resultado.rows
        });
    } catch (error) {
        console.error("Error en getReservaciones:", error.message);
        res.status(500).json({ message: "Error interno al obtener las reservaciones." });
    }
};

// 2. Crear una nueva reservación
const createReservacion = async (req, res) => {
    const { mesa_id, fecha, hora, usuario_id } = req.body;

    if (!mesa_id || !fecha || !hora) {
        return res.status(400).json({ message: "La mesa, la fecha y la hora son campos obligatorios." });
    }

    try {
        // Validar si la mesa existe y está disponible
        const mesa = await pool.query('SELECT * FROM mesas WHERE id = $1', [mesa_id]);
        if (mesa.rows.length === 0 || !mesa.rows[0].disponible) {
            return res.status(400).json({ message: "La mesa seleccionada no está disponible o no existe." });
        }

        // Insertar la reservación en la base de datos de Postgres
        const nuevaReservacion = await pool.query(
            'INSERT INTO reservaciones (mesa_id, fecha, hora, usuario_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [mesa_id, fecha, hora, usuario_id || null]
        );

        res.status(201).json({
            message: "Reservación creada con éxito.",
            reservacion: nuevaReservacion.rows[0]
        });
    } catch (error) {
        console.error("Error en createReservacion:", error.message);
        res.status(500).json({ message: "Error interno al procesar la reservación." });
    }
};

// Exportamos las funciones exactas para las rutas
module.exports = {
    getReservaciones,
    createReservacion
};