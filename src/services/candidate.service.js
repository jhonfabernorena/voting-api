
const db = require('../config/database');

const getAllCandidates = async () => {
    const result = await db.query(
        'SELECT * FROM candidates ORDER BY id ASC'
    );

    return result.rows;
};

const getCandidateById = async (id) => {
    const result = await db.query(
        'SELECT * FROM candidates WHERE id = $1',
        [id]
    );

    return result.rows[0];
};

const createCandidate = async (name, party) => {
    // Verificar si el nombre ya está registrado como votante
    const voter = await db.query(
        `SELECT id FROM voters
         WHERE LOWER(TRIM(name)) = LOWER(TRIM($1))`,
        [name]
    );

    if (voter.rows.length > 0) {
        const error = new Error(
            'No se puede registrar el candidato porque ya existe un votante con ese nombre.'
        );

        error.statusCode = 409;
        throw error;
    }

    // Verificar si el candidato ya existe
    const existingCandidate = await db.query(
        `SELECT id FROM candidates
         WHERE LOWER(TRIM(name)) = LOWER(TRIM($1))`,
        [name]
    );

    if (existingCandidate.rows.length > 0) {
        const error = new Error(
            'Ya existe un candidato registrado con ese nombre.'
        );

        error.statusCode = 409;
        throw error;
    }

    const result = await db.query(
        `INSERT INTO candidates (name, party)
         VALUES ($1, $2)
         RETURNING *`,
        [name, party]
    );

    return result.rows[0];
};

const updateCandidate = async (id, name, party) => {
    const voter = await db.query(
        `SELECT id FROM voters
         WHERE LOWER(TRIM(name)) = LOWER(TRIM($1))`,
        [name]
    );

    if (voter.rows.length > 0) {
        const error = new Error(
            'No se puede actualizar el candidato porque ya existe un votante con ese nombre.'
        );

        error.statusCode = 409;
        throw error;
    }

    const existingCandidate = await db.query(
        `SELECT id FROM candidates
         WHERE LOWER(TRIM(name)) = LOWER(TRIM($1))
         AND id != $2`,
        [name, id]
    );

    if (existingCandidate.rows.length > 0) {
        const error = new Error(
            'Ya existe otro candidato con ese nombre.'
        );

        error.statusCode = 409;
        throw error;
    }

    const result = await db.query(
        `UPDATE candidates
         SET name = $1, party = $2, updated_at = CURRENT_TIMESTAMP
         WHERE id = $3
         RETURNING *`,
        [name, party, id]
    );

    return result.rows[0];
};

const deleteCandidate = async (id) => {
    const result = await db.query(
        'DELETE FROM candidates WHERE id = $1 RETURNING *',
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllCandidates,
    getCandidateById,
    createCandidate,
    updateCandidate,
    deleteCandidate
};
