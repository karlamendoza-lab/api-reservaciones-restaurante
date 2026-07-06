const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Reservaciones de Restaurante',
            version: '1.0.0',
            description: 'Documentación de la API con sistema de roles y autenticación JWT',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor Local',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },
    // Apuntamos a donde van a estar nuestras rutas para que Swagger lea los comentarios
    apis: ['./routes/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerDocs = (app, port) => {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    console.log(`📑 Documentación de la API disponible en http://localhost:${port}/api-docs`);
};

module.exports = { swaggerDocs };