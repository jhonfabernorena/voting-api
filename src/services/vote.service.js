const db = require('../config/database');

// Obtener todos los votos
const getAllVotes = async () => {
    const result = await db.query(`
        SELECT
            v.id,
            v.voter_id,
            voters.name AS voter_name,
            v.candidate_id,
            candidates.name AS candidate_name,
            candidates.party
        FROM votes v
        INNER JOIN voters ON v.voter_id = voters.id
        INNER JOIN candidates ON v.candidate_id = candidates.id
        ORDER BY v.id ASC
    `);

    return result.rows;
};

// Registrar un voto
const createVote = async (voterId, candidateId) => {
    const client = await db.connect();

    try {
        await client.query('BEGIN');

        // Comprobar que el votante existe y bloquear su registro
        const voter = await client.query(
            'SELECT id FROM voters WHERE id = $1 FOR UPDATE',
            [voterId]
        );

        if (voter.rows.length === 0) {
            throw new Error('VOTER_NOT_FOUND');
        }

        // Comprobar que el candidato existe
        const candidate = await client.query(
            'SELECT id FROM candidates WHERE id = $1',
            [candidateId]
        );

        if (candidate.rows.length === 0) {
            throw new Error('CANDIDATE_NOT_FOUND');
        }

        // Comprobar si el votante ya votó
        const existingVote = await client.query(
            'SELECT id FROM votes WHERE voter_id = $1',
            [voterId]
        );

        if (existingVote.rows.length > 0) {
            throw new Error('ALREADY_VOTED');
        }

        // Registrar voto
        const result = await client.query(
            `INSERT INTO votes (voter_id, candidate_id)
             VALUES ($1, $2)
             RETURNING *`,
            [voterId, candidateId]
        );

        await client.query('COMMIT');

        return result.rows[0];

    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

// Obtener resultados
const getVotingResults = async () => {
    const result = await db.query(`
        SELECT
            c.id AS candidate_id,
            c.name AS candidate_name,
            c.party,
            COUNT(v.id) AS total_votes
        FROM candidates c
        LEFT JOIN votes v ON c.id = v.candidate_id
        GROUP BY c.id, c.name, c.party
        ORDER BY total_votes DESC
    `);

    return result.rows;
};

module.exports = {
    getAllVotes,
    createVote,
    getVotingResults
};