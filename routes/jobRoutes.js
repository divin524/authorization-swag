const express = require("express");
const router = express.Router();
const JobDetails = require("../models/jobDetails");
const auth = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: JobDetails
 *   description: User job details management
 * security:
 *   - bearerAuth: []
 */

/**
 * @swagger
 * /job:
 *   post:
 *     summary: Add job details
 *     tags: [JobDetails]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [department, role, startDate]
 *             properties:
 *               department:
 *                 type: string
 *                 example: IT
 *               role:
 *                 type: string
 *                 example: Developer
 *               startDate:
 *                 type: string
 *                 example: 2025-01-01
 *     responses:
 *       201:
 *         description: Job details added
 */
router.post("/", auth, async (req, res) => {
  try {
    const job = new JobDetails({ ...req.body, userId: req.user.id });
    await job.save();
    res.status(201).json({ message: "Job details added" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /job:
 *   get:
 *     summary: Get job details for logged-in user
 *     tags: [JobDetails]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Job details
 */
router.get("/", auth, async (req, res) => {
  const jobs = await JobDetails.find({ userId: req.user.id });
  res.json(jobs);
});

module.exports = router;

