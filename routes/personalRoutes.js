const express = require("express");
const router = express.Router();
const PersonalData = require("../models/personalData");
const auth = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: PersonalData
 *   description: User personal data management
 * security:
 *   - bearerAuth: []
 */

/**
 * @swagger
 * /personal:
 *   post:
 *     summary: Add personal data
 *     tags: [PersonalData]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [address, phone, dob]
 *             properties:
 *               address:
 *                 type: string
 *                 example: 123 Main St
 *               phone:
 *                 type: string
 *                 example: 9876543210
 *               dob:
 *                 type: string
 *                 example: 1990-01-01
 *     responses:
 *       201:
 *         description: Personal data added
 */
router.post("/", auth, async (req, res) => {
  try {
    const data = new PersonalData({ ...req.body, userId: req.user.id });
    await data.save();
    res.status(201).json({ message: "Personal data added" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /personal:
 *   get:
 *     summary: Get personal data for logged-in user
 *     tags: [PersonalData]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Personal data
 */
router.get("/", auth, async (req, res) => {
  const data = await PersonalData.find({ userId: req.user.id });
  res.json(data);
});

module.exports = router;

