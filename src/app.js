const express = require('express');
const cors = require('cors');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();

app.use(cors());
app.use(express.json());

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/api/voters', require('./routes/voter.routes'));
app.use('/api/candidates', require('./routes/candidate.routes'));
app.use('/api/votes', require('./routes/vote.routes'));

app.get('/', (req, res) => {
    res.json({ message: 'Voting API funcionando correctamente' });
});

module.exports = app;