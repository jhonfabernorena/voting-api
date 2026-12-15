const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Verificar conexión
pool.connect()
    .then(client => {
        
        client.release();
    })
    .catch(error => {
        
    });

module.exports = pool;