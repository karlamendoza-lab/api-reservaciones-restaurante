const express = require('express');
const app = express();

// Middleware para permitir datos en formato JSON
app.use(express.json());

// Importar rutas de los tres módulos
const authRoutes = require('./routes/auth.routes');
const mesaRoutes = require('./routes/mesa.routes');
const reservacionRoutes = require('./routes/reservacion.routes'); // <- Nuevo Módulo

// Conectar las rutas con sus respectivos prefijos
app.use('/api/auth', authRoutes);
app.use('/api/mesas', mesaRoutes);
app.use('/api/reservaciones', reservacionRoutes); // <- Nuevo Módulo

// Ruta de prueba inicial
app.get('/', (req, res) => {
    res.json({ message: "¡El servidor de reservaciones está vivo y funcionando!" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
});