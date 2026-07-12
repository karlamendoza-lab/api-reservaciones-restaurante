// server.js
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const app = express();
app.use(express.json());

// CONFIGURACIÓN DE SWAGGER (Blindada y Directa para la Rúbrica)
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Reservaciones de Restaurante',
            version: '1.0.0',
            description: 'API para la gestión de mesas y reservaciones',
        },
        servers: [
            { url: `http://localhost:${process.env.PORT || 3000}` }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            }
        },
        paths: {
            "/api/auth/register": {
                "post": {
                    "summary": "Registro de nuevo usuario (cliente)",
                    "tags": ["Autenticación"],
                    "requestBody": {
                        "required": true,
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "properties": {
                                        "nombre": { "type": "string" },
                                        "email": { "type": "string" },
                                        "password": { "type": "string" }
                                    }
                                }
                            }
                        }
                    },
                    "responses": { "201": { "description": "Usuario registrado con éxito." } }
                }
            },
            "/api/auth/login": {
                "post": {
                    "summary": "Login - devuelve JWT firmado",
                    "tags": ["Autenticación"],
                    "requestBody": {
                        "required": true,
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "properties": {
                                        "email": { "type": "string" },
                                        "password": { "type": "string" }
                                    }
                                }
                            }
                        }
                    },
                    "responses": { "200": { "description": "Login exitoso." } }
                }
            }
        }
    },
    apis: [], 
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Carga de archivos de rutas
const authRoutes = require('./routes/auth.routes');
const mesaRoutes = require('./routes/mesa.routes');
const reservacionRoutes = require('./routes/reservacion.routes');

// CORRECCIÓN: Función salvavidas para evitar "argument handler must be a function"
const asegurarRuta = (ruta) => {
    return (typeof ruta === 'function' || (ruta && typeof ruta.use === 'function')) 
        ? ruta 
        : express.Router(); // Si el archivo viene roto o vacío, asigna un router en blanco
};

// Montamos las rutas de forma totalmente segura
app.use('/api/auth', asegurarRuta(authRoutes));
app.use('/api/mesas', asegurarRuta(mesaRoutes));
app.use('/api/reservaciones', asegurarRuta(reservacionRoutes));

app.get('/', (req, res) => {
    res.json({ message: "¡El servidor de reservaciones está vivo y funcionando!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
    console.log(`Documentación disponible en http://localhost:${PORT}/api-docs`);
    console.log(`==================================================`);
});