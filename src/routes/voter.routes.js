
const express = require('express');
const router = express.Router();

const voterController = require('../controllers/voter.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     Voter:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Juan Perez
 *         document:
 *           type: string
 *           example: "1000000001"
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *
 *     VoterInput:
 *       type: object
 *       required:
 *         - name
 *         - document
 *       properties:
 *         name:
 *           type: string
 *           example: Juan Perez
 *         document:
 *           type: string
 *           example: "1000000001"
 */

/**
 * @swagger
 * /api/voters:
 *   get:
 *     summary: Obtener todos los votantes
 *     tags: [Votantes]
 *     responses:
 *       200:
 *         description: Lista de votantes
 *         content:
 *           application/json:
 *             example:
 *               - id: 1
 *                 name: Juan Perez
 *                 document: "1000000001"
 */

/**
 * @swagger
 * /api/voters/{id}:
 *   get:
 *     summary: Obtener un votante por ID
 *     tags: [Votantes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Votante encontrado
 *       404:
 *         description: Votante no encontrado
 */

/**
 * @swagger
 * /api/voters:
 *   post:
 *     summary: Registrar un nuevo votante
 *     tags: [Votantes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VoterInput'
 *           example:
 *             name: Juan Perez
 *             document: "1000000001"
 *     responses:
 *       201:
 *         description: Votante registrado correctamente
 *       409:
 *         description: El documento ya está registrado o existe como candidato
 *       400:
 *         description: Datos inválidos
 */

/**
 * @swagger
 * /api/voters/{id}:
 *   put:
 *     summary: Actualizar un votante
 *     tags: [Votantes]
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
 *             $ref: '#/components/schemas/VoterInput'
 *           example:
 *             name: Juan Perez Actualizado
 *             document: "1000000001"
 *     responses:
 *       200:
 *         description: Votante actualizado correctamente
 *       409:
 *         description: Documento duplicado o conflicto de roles
 *       404:
 *         description: Votante no encontrado
 */

/**
 * @swagger
 * /api/voters/{id}:
 *   delete:
 *     summary: Eliminar un votante
 *     tags: [Votantes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Votante eliminado correctamente
 *       404:
 *         description: Votante no encontrado
 *       409:
 *         description: El votante tiene votos registrados y no puede eliminarse
 */

// Rutas de votantes
router.get('/', voterController.getAllVoters);
router.get('/:id', voterController.getVoterById);
router.post('/', voterController.createVoter);
router.put('/:id', voterController.updateVoter);
router.delete('/:id', voterController.deleteVoter);

module.exports = router;
