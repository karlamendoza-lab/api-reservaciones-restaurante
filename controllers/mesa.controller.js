// Base de datos simulada en memoria para las mesas del restaurante
const mesas = [
    { id: 1, numero: "Mesa 1", capacidad: 4, estado: "disponible" },
    { id: 2, numero: "Mesa 2", capacidad: 2, estado: "disponible" },
    { id: 3, numero: "Mesa 3", capacidad: 6, estado: "ocupada" }
];

// 1. Obtener todas las mesas (Cualquier usuario autenticado puede verlas)
const getMesas = (req, res) => {
    res.json({
        message: "Mesas obtenidas con éxito",
        mesas: mesas
    });
};

// 2. Crear una nueva mesa (SOLO permitido para el rol 'admin')
const createMesa = (req, res) => {
    const { numero, capacidad } = req.body;

    if (!numero || !capacidad) {
        return res.status(400).json({ message: "El número y la capacidad son obligatorios." });
    }

    const nuevaMesa = {
        id: mesas.length + 1,
        numero,
        capacidad: parseInt(capacidad),
        estado: "disponible" // Toda mesa nueva inicia disponible
    };

    mesas.push(nuevaMesa);
    res.status(201).json({
        message: "Mesa creada con éxito.",
        mesa: nuevaMesa
    });
};

module.exports = { getMesas, createMesa };