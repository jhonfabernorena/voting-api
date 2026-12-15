const db = require('../config/database');

// Obtener todos los votantes
const getAllVoters = async () => {
    const result = await db.query(
        'SELECT * FROM voters ORDER BY id ASC'
    );

    return result.rows;
};

// Obtener votante por ID
const getVoterById = async (id) => {
    const result = await db.query(
        'SELECT * FROM voters WHERE id = $1',
        [id]
    );

    return result.rows[0] || null;
};

// Crear votante

const createVoter = async (name, document) => {
    // Comprobar si el documento ya existe
    const existingVoter = await db.query(
        'SELECT id FROM voters WHERE document = $1',
        [document]
    );

    if (existingVoter.rows.length > 0) {
        const error = new Error(
            'El documento ya se encuentra registrado como votante.'
        );
        error.statusCode = 409;
        throw error;
    }

    // Comprobar si ya existe como candidato
    const existingCandidate = await db.query(
        `SELECT id FROM candidates
         WHERE LOWER(TRIM(name)) = LOWER(TRIM($1))`,
        [name]
    );

    if (existingCandidate.rows.length > 0) {
        const error = new Error(
            'No se puede registrar como votante porque esta persona ya está registrada como candidato.'
        );
        error.statusCode = 409;
        throw error;
    }

    const result = await db.query(
        `INSERT INTO voters (name, document)
         VALUES ($1, $2)
         RETURNING *`,
        [name, document]
    );

    return result.rows[0];
};


// Actualizar votante
const updateVoter = async (id, name, document) => {
    const result = await db.query(
        `UPDATE voters
         SET name = $1, document = $2
         WHERE id = $3
         RETURNING *`,
        [name, document, id]
    );

    return result.rows[0] || null;
};

// Eliminar votante
const deleteVoter = async (id) => {
    const result = await db.query(
        'DELETE FROM voters WHERE id = $1 RETURNING *',
        [id]
    );

    return result.rows[0] || null;
};

module.exports = {
    getAllVoters,
    getVoterById,
    createVoter,
    updateVoter,
    deleteVoter
};