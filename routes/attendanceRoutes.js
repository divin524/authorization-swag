const express = require("express");
const router = express.Router();
const Attendance = require("../models/attendance");
const auth = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: User attendance management
 * security:
 *   - bearerAuth: []
 */

/**
 * @swagger
 * /attendance:
 *   post:
 *     summary: Record attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [date, status]
 *             properties:
 *               date:
 *                 type: string
 *                 example: 2025-11-25
 *               status:
 *                 type: string
 *                 enum: [present, absent]
 *                 example: present
 *     responses:
 *       201:
 *         description: Attendance recorded
 */
router.post("/", auth, async (req, res) => {
  try {
    const attendance = new Attendance({ ...req.body, userId: req.user.id });
    await attendance.save();
    res.status(201).json({ message: "Attendance recorded" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /attendance:
 *   get:
 *     summary: Get attendance for logged-in user
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance records
 */
router.get("/", auth, async (req, res) => {
  const records = await Attendance.find({ userId: req.user.id });
  res.json(records);
});

module.exports = router;

