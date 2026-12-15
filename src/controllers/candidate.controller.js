const candidateService = require('../services/candidate.service');

// Obtener todos los candidatos
const getAllCandidates = async (req, res, next) => {
    try {
        const candidates = await candidateService.getAllCandidates();

        res.status(200).json({
            success: true,
            data: candidates
        });
    } catch (error) {
        next(error);
    }
};

// Obtener candidato por ID
const getCandidateById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const candidate = await candidateService.getCandidateById(id);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidato no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: candidate
        });
    } catch (error) {
        next(error);
    }
};

// Crear candidato
const createCandidate = async (req, res, next) => {
    try {
        const { name, party } = req.body;

        if (!name || !party) {
            return res.status(400).json({
                success: false,
                message: 'El nombre y el partido son obligatorios'
            });
        }

        const candidate = await candidateService.createCandidate(name, party);

        res.status(201).json({
            success: true,
            message: 'Candidato registrado correctamente',
            data: candidate
        });
    } catch (error) {
        next(error);
    }
};

// Actualizar candidato
const updateCandidate = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, party } = req.body;

        if (!name || !party) {
            return res.status(400).json({
                success: false,
                message: 'El nombre y el partido son obligatorios'
            });
        }

        const candidate = await candidateService.updateCandidate(
            id,
            name,
            party
        );

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidato no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Candidato actualizado correctamente',
            data: candidate
        });
    } catch (error) {
        next(error);
    }
};

// Eliminar candidato
const deleteCandidate = async (req, res, next) => {
    try {
        const { id } = req.params;

        const candidate = await candidateService.deleteCandidate(id);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidato no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Candidato eliminado correctamente'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllCandidates,
    getCandidateById,
    createCandidate,
    updateCandidate,
    deleteCandidate
};