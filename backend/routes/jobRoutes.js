const express = require("express");
const Job = require("../models/Job");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/jobs
rrouter.post("/", protect, async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      user: req.userId,
    });

    res.status(201).json(job);
  } catch (error) {
    console.error("Create job error:", error);

    res.status(400).json({
      message: error.message,
    });
  }
});

// GET /api/jobs
router.get("/", protect,async (req, res) => {
  try {
    const jobs = await Job.find({
  user: req.userId,
}).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// PUT /api/jobs/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json(job);
  } catch (error) {
    console.error("Update job error:", error);

    res.status(400).json({
      message: error.message,
    });
  }
});

// DELETE /api/jobs/:id
router.delete("/:id",protect, async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
  _id: req.params.id,
  user: req.userId,
});

    if (!job) {
      return res.status(404).json({
        message: "Job application not found",
      });
    }

    res.status(200).json({
      message: "Job application deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

module.exports = router;