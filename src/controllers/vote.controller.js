const voteService = require('../services/vote.service');

// Obtener todos los votos
const getAllVotes = async (req, res, next) => {
    try {
        const votes = await voteService.getAllVotes();

        res.status(200).json({
            success: true,
            data: votes
        });
    } catch (error) {
        next(error);
    }
};

// Registrar voto
const createVote = async (req, res, next) => {
    try {
        const { voter_id, candidate_id } = req.body;

        if (!voter_id || !candidate_id) {
            return res.status(400).json({
                success: false,
                message: 'El votante y el candidato son obligatorios'
            });
        }

        const vote = await voteService.createVote(voter_id, candidate_id);

        res.status(201).json({
            success: true,
            message: 'Voto registrado correctamente',
            data: vote
        });
    } catch (error) {
        const errors = {
            VOTER_NOT_FOUND: {
                status: 404,
                message: 'El votante no existe'
            },
            CANDIDATE_NOT_FOUND: {
                status: 404,
                message: 'El candidato no existe'
            },
            ALREADY_VOTED: {
                status: 409,
                message: 'Este votante ya ha registrado su voto'
            }
        };

        const knownError = errors[error.message];

        if (knownError) {
            return res.status(knownError.status).json({
                success: false,
                message: knownError.message
            });
        }

        next(error);
    }
};

// Obtener resultados
const getVotingResults = async (req, res, next) => {
    try {
        const results = await voteService.getVotingResults();

        res.status(200).json({
            success: true,
            data: results
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllVotes,
    createVote,
    getVotingResults
};