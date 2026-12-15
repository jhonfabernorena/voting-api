require('dotenv').config();

const app = require('./app');
const db = require('./config/database');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Comprobar conexión a PostgreSQL
        await db.query('SELECT NOW()');

        

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`URL: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
        process.exit(1);
    }
};

startServer();