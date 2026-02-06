import { Router } from "express";
import prisma from "../prisma/prisma.js";
import { authMiddleware } from "../middlewares/service.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Gestión de tickets de soporte
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   schemas:
 *     Ticket:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 42
 *         DCName:
 *           type: string
 *           example: Toshio#1337
 *         status:
 *           type: string
 *           enum: [OPEN, CLOSED]
 *           example: OPEN
 *         createdAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /tickets:
 *   post:
 *     summary: Crear un nuevo ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Ticket creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Ticket'
 *       401:
 *         description: No autorizado
 */
router.post("/", authMiddleware, async (req, res) => {
  const { sub: userId, DCName } = req.user;

  const ticket = await prisma.ticket.create({
    data: {
      userId,
      DCName,
      status: "OPEN",
    },
  });

  res.status(201).json(ticket);
});

/**
 * @swagger
 * /tickets:
 *   get:
 *     summary: Obtener los tickets del usuario autenticado
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tickets
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Ticket'
 */
router.get("/", authMiddleware, async (req, res) => {
  const { sub: userId } = req.user;

  const tickets = await prisma.ticket.findMany({
    where: { userId },
  });

  res.json(tickets);
});

/**
 * @swagger
 * /tickets/{id}/close:
 *   patch:
 *     summary: Cerrar un ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket cerrado
 *       404:
 *         description: Ticket no encontrado
 */
router.patch("/:id/close", authMiddleware, async (req, res) => {
  const ticketId = Number(req.params.id);

  const ticket = await prisma.ticket.update({
    where: { id: ticketId },
    data: { status: "CLOSED" },
  });

  res.json(ticket);
});

export default router;
