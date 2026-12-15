
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Voting API',
            version: '1.0.0',
            description: 'API REST para la gestión de votantes, candidatos y votaciones.'
        },
        servers: [
    {
        url: 'https://voting-api-eeoz.onrender.com',
        description: 'Servidor de producción'
    },
    {
        url: 'http://localhost:3000',
        description: 'Servidor local'
    }
],
        tags: [
            { name: 'Votantes', description: 'Gestión de votantes' },
            { name: 'Candidatos', description: 'Gestión de candidatos' },
            { name: 'Votos', description: 'Registro y estadísticas de votos' }
        ]
    },
    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
