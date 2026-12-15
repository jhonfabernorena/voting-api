
const express = require('express');
const router = express.Router();

const voteController = require('../controllers/vote.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     VoteInput:
 *       type: object
 *       required:
 *         - voter_id
 *         - candidate_id
 *       properties:
 *         voter_id:
 *           type: integer
 *           example: 1
 *         candidate_id:
 *           type: integer
 *           example: 1
 *
 *     Vote:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         voter_id:
 *           type: integer
 *           example: 1
 *         candidate_id:
 *           type: integer
 *           example: 1
 *         created_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/votes:
 *   get:
 *     summary: Obtener todos los votos registrados
 *     tags: [Votos]
 *     responses:
 *       200:
 *         description: Lista de votos
 *         content:
 *           application/json:
 *             example:
 *               - id: 1
 *                 voter_id: 1
 *                 candidate_id: 1
 *                 created_at: "2026-12-15T10:00:00.000Z"
 */

/**
 * @swagger
 * /api/votes:
 *   post:
 *     summary: Registrar un voto
 *     description: Cada votante solamente puede registrar un voto.
 *     tags: [Votos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VoteInput'
 *           example:
 *             voter_id: 1
 *             candidate_id: 1
 *     responses:
 *       201:
 *         description: Voto registrado correctamente
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: El votante ya registró un voto o existe una referencia inválida
 */

/**
 * @swagger
 * /api/votes/results:
 *   get:
 *     summary: Consultar estadísticas de votación
 *     description: Obtiene la cantidad de votos registrados por candidato.
 *     tags: [Votos]
 *     responses:
 *       200:
 *         description: Resultados de las votaciones
 *         content:
 *           application/json:
 *             example:
 *               - candidate_id: 1
 *                 name: Carlos Rodriguez
 *                 party: Partido Nacional
 *                 total_votes: "2"
 *               - candidate_id: 2
 *                 name: Maria Lopez
 *                 party: Partido Liberal
 *                 total_votes: "1"
 */

// Rutas de votaciones
router.get('/', voteController.getAllVotes);
router.post('/', voteController.createVote);
router.get('/results', voteController.getVotingResults);

module.exports = router;
