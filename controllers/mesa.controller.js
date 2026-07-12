const pool = require('../config/db'); // Importamos tu conexión a Postgres

// 1. Listar mesas (Acceso Público — Con filtro opcional de disponibilidad)
const getMesas = async (req, res) => {
    const { disponible } = req.query; // Ejemplo: /api/mesas?disponible=true

    try {
        let queryText = 'SELECT id, numero, capacidad, disponible, created_at FROM mesas';
        const queryParams = [];

        // Si pasan el filtro por la URL, adaptamos la consulta SQL
        if (disponible !== undefined) {
            queryText += ' WHERE disponible = $1';
            queryParams.push(disponible === 'true');
        }

        queryText += ' ORDER BY numero ASC';

        const resultado = await pool.query(queryText, queryParams);
        
        res.status(200).json({
            message: "Mesas obtenidas con éxito.",
            mesas: resultado.rows
        });
    } catch (error) {
        console.error("Error en getMesas:", error.message);
        res.status(500).json({ message: "Error interno al obtener las mesas." });
    }
};

// 2. Detalle de una mesa específica (Acceso Público)
const getMesaById = async (req, res) => {
    const { id } = req.params;

    try {
        const resultado = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);
        
        if (resultado.rows.length === 0) {
            return res.status(404).json({ message: "La mesa solicitada no existe." });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (error) {
        console.error("Error en getMesaById:", error.message);
        res.status(500).json({ message: "Error interno al obtener el detalle de la mesa." });
    }
};

// 3. Crear una nueva mesa (SOLO Admin)
const createMesa = async (req, res) => {
    const { numero, capacidad } = req.body;

    if (!numero || !capacidad) {
        return res.status(400).json({ message: "El número de mesa y la capacidad son obligatorios." });
    }

    try {
        // Validar si ya existe una mesa con ese mismo número (regla UNIQUE en SQL)
        const existeMesa = await pool.query('SELECT * FROM mesas WHERE numero = $1', [numero]);
        if (existeMesa.rows.length > 0) {
            return res.status(400).json({ message: `La mesa número ${numero} ya se encuentra registrada.` });
        }

        // Insertar en Postgres (disponible se pone en true por defecto en el SQL)
        const nuevaMesa = await pool.query(
            'INSERT INTO mesas (numero, capacidad) VALUES ($1, $2) RETURNING *',
            [parseInt(numero), parseInt(capacidad)]
        );

        res.status(201).json({
            message: "Mesa creada con éxito.",
            mesa: nuevaMesa.rows[0]
        });
    } catch (error) {
        console.error("Error en createMesa:", error.message);
        res.status(500).json({ message: "Error interno al crear la mesa." });
    }
};

// 4. Actualizar datos de una mesa (SOLO Admin)
const updateMesa = async (req, res) => {
    const { id } = req.params;
    const { numero, capacidad, disponible } = req.body;

    try {
        // Verificar que la mesa exista
        const mesaExistente = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);
        if (mesaExistente.rows.length === 0) {
            return res.status(404).json({ message: "Mesa no encontrada." });
        }

        // Mantener valores actuales si no se envían en el body
        const nuevoNumero = numero !== undefined ? parseInt(numero) : mesaExistente.rows[0].numero;
        const nuevaCapacidad = capacidad !== undefined ? parseInt(capacidad) : mesaExistente.rows[0].capacidad;
        const nuevoDisponible = disponible !== undefined ? disponible : mesaExistente.rows[0].disponible;

        const resultado = await pool.query(
            'UPDATE mesas SET numero = $1, capacidad = $2, disponible = $3 WHERE id = $4 RETURNING *',
            [nuevoNumero, nuevaCapacidad, nuevoDisponible, id]
        );

        res.status(200).json({
            message: "Mesa actualizada con éxito.",
            mesa: resultado.rows[0]
        });
    } catch (error) {
        console.error("Error en updateMesa:", error.message);
        res.status(500).json({ message: "Error interno al actualizar la mesa." });
    }
};

// 5. Desactivar mesa — Soft Delete (SOLO Admin)
const deleteMesa = async (req, res) => {
    const { id } = req.params;

    try {
        const mesaExistente = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);
        if (mesaExistente.rows.length === 0) {
            return res.status(404).json({ message: "La mesa que intentas desactivar no existe." });
        }

        // Aplicamos el SOFT DELETE cambiando disponible a false (Exigencia Rúbrica)
        const mesaDesactivada = await pool.query(
            'UPDATE mesas SET disponible = false WHERE id = $1 RETURNING *',
            [id]
        );

        res.status(200).json({
            message: "Mesa desactivada con éxito (Soft Delete).",
            mesa: mesaDesactivada.rows[0]
        });
    } catch (error) {
        console.error("Error en deleteMesa:", error.message);
        res.status(500).json({ message: "Error interno al ejecutar el borrado lógico." });
    }
};

module.exports = { 
    getMesas, 
    getMesaById, 
    createMesa, 
    updateMesa, 
    deleteMesa 
};