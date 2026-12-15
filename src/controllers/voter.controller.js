const voterService = require('../services/voter.service');

// Obtener todos los votantes
const getAllVoters = async (req, res, next) => {
    try {
        const voters = await voterService.getAllVoters();

        res.status(200).json({
            success: true,
            data: voters
        });
    } catch (error) {
        next(error);
    }
};

// Obtener votante por ID
const getVoterById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const voter = await voterService.getVoterById(id);

        if (!voter) {
            return res.status(404).json({
                success: false,
                message: 'Votante no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: voter
        });
    } catch (error) {
        next(error);
    }
};

// Crear votante
const createVoter = async (req, res, next) => {
    try {
        const { name, document } = req.body;

        if (!name || !document) {
            return res.status(400).json({
                success: false,
                message: 'El nombre y el documento son obligatorios'
            });
        }

        const voter = await voterService.createVoter(name, document);

        res.status(201).json({
            success: true,
            message: 'Votante registrado correctamente',
            data: voter
        });
    } catch (error) {
        next(error);
    }
};

// Actualizar votante
const updateVoter = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, document } = req.body;

        if (!name || !document) {
            return res.status(400).json({
                success: false,
                message: 'El nombre y el documento son obligatorios'
            });
        }

        const voter = await voterService.updateVoter(id, name, document);

        if (!voter) {
            return res.status(404).json({
                success: false,
                message: 'Votante no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Votante actualizado correctamente',
            data: voter
        });
    } catch (error) {
        next(error);
    }
};

// Eliminar votante
const deleteVoter = async (req, res, next) => {
    try {
        const { id } = req.params;

        const voter = await voterService.deleteVoter(id);

        if (!voter) {
            return res.status(404).json({
                success: false,
                message: 'Votante no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Votante eliminado correctamente'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllVoters,
    getVoterById,
    createVoter,
    updateVoter,
    deleteVoter
};