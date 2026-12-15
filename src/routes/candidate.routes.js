
const express = require('express');
const router = express.Router();

const candidateController = require('../controllers/candidate.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     CandidateInput:
 *       type: object
 *       required:
 *         - name
 *         - party
 *       properties:
 *         name:
 *           type: string
 *           example: Carlos Rodriguez
 *         party:
 *           type: string
 *           example: Partido Nacional
 *
 *     Candidate:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Carlos Rodriguez
 *         party:
 *           type: string
 *           example: Partido Nacional
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/candidates:
 *   get:
 *     summary: Obtener todos los candidatos
 *     tags: [Candidatos]
 *     responses:
 *       200:
 *         description: Lista de candidatos
 *         content:
 *           application/json:
 *             example:
 *               - id: 1
 *                 name: Carlos Rodriguez
 *                 party: Partido Nacional
 *               - id: 2
 *                 name: Maria Lopez
 *                 party: Partido Liberal
 */

/**
 * @swagger
 * /api/candidates/{id}:
 *   get:
 *     summary: Obtener un candidato por ID
 *     tags: [Candidatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Candidato encontrado
 *       404:
 *         description: Candidato no encontrado
 */

/**
 * @swagger
 * /api/candidates:
 *   post:
 *     summary: Registrar un candidato
 *     tags: [Candidatos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CandidateInput'
 *           example:
 *             name: Carlos Rodriguez
 *             party: Partido Nacional
 *     responses:
 *       201:
 *         description: Candidato registrado correctamente
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: Ya existe un candidato o votante con ese nombre
 */

/**
 * @swagger
 * /api/candidates/{id}:
 *   put:
 *     summary: Actualizar un candidato
 *     tags: [Candidatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CandidateInput'
 *           example:
 *             name: Carlos Rodriguez Actualizado
 *             party: Partido Nacional
 *     responses:
 *       200:
 *         description: Candidato actualizado correctamente
 *       404:
 *         description: Candidato no encontrado
 *       409:
 *         description: Ya existe un candidato o votante con ese nombre
 */

/**
 * @swagger
 * /api/candidates/{id}:
 *   delete:
 *     summary: Eliminar un candidato
 *     tags: [Candidatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Candidato eliminado correctamente
 *       404:
 *         description: Candidato no encontrado
 *       409:
 *         description: El candidato tiene votos registrados y no puede eliminarse
 */

// Rutas de candidatos
router.get('/', candidateController.getAllCandidates);
router.get('/:id', candidateController.getCandidateById);
router.post('/', candidateController.createCandidate);
router.put('/:id', candidateController.updateCandidate);
router.delete('/:id', candidateController.deleteCandidate);

module.exports = router;
