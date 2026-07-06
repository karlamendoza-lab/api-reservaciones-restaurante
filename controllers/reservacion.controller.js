// Base de datos simulada en memoria para las reservaciones
const reservaciones = [
    { id: 1, usuarioId: 2, mesaId: 1, fecha: "2026-07-10", hora: "20:00", personas: 3, estado: "confirmada" }
];

// 1. Obtener reservaciones según el rol del usuario
const getReservaciones = (req, res) => {
    // Si es administrador, ve todas las reservaciones del restaurante
    if (req.user.role === 'admin') {
        return res.json({ message: "Listado completo de reservaciones obtenido con éxito", reservaciones });
    }
    
    // Si es cliente, solo ve sus propias reservaciones por seguridad
    const misReservaciones = reservaciones.filter(r => r.usuarioId === req.user.id);
    res.json({
        message: "Tus reservaciones han sido obtenidas con éxito",
        reservaciones: misReservaciones
    });
};

// 2. Crear una nueva reservación (Cualquier cliente autenticado puede hacerlo)
const createReservacion = (req, res) => {
    const { mesaId, fecha, hora, personas } = req.body;

    if (!mesaId || !fecha || !hora || !personas) {
        return res.status(400).json({ message: "Todos los campos (mesaId, fecha, hora, personas) son obligatorios." });
    }

    // Estructura de la nueva reservación vinculando el ID del usuario logueado desde el Token
    const nuevaReservacion = {
        id: reservaciones.length + 1,
        usuarioId: req.user.id, // Obtenido automáticamente del middleware de autenticación
        mesaId: parseInt(mesaId),
        fecha,
        hora,
        personas: parseInt(personas),
        estado: "confirmada"
    };

    reservaciones.push(nuevaReservacion);
    res.status(201).json({
        message: "¡Reservación creada exitosamente!",
        reservacion: nuevaReservacion
    });
};

module.exports = { getReservaciones, createReservacion };