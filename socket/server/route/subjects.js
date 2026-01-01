const express = require("express");
const router = express.Router();
const { variation } = require("../models");
const { subjects } = require("../models");
const { verifyToken } = require("../middleware/middleware");

// Get all subjects under a user's grade (authenticated)
router.get("/profile/subjects", verifyToken, async (req, res) => {
  const { gradeId, grade } = req.query; // Use query params
  try {
    const allSubjectsUnderGrades = await subjects.findAll({
      where: {
        gradeId,
        grade,
        userId: req.user.id,
        name: req.user.name,
      },
    });
    res.json(allSubjectsUnderGrades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all subjects for a specific grade by res
router.get("/subjects/:Id", async (req, res) => {
  const Id = req.params.Id;

  try {
    const getVariation = await variation.findAll({
      where: { subjectId: Id },
    });
    if (getVariation.length === 0) {
      return res.status(404).json({ message: "No variations found." });
    }
    res.json(getVariation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new subject
router.post("/newSubject", async (req, res) => {
  const { name, grade, gradeId } = req.body;
  try {
    const creatingNewSubject = await subjects.create({ name, grade, gradeId });
    res.status(201).json({
      message: "Subject created successfully",
      subject: creatingNewSubject,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
