const express = require("express");
const router = express.Router();
const { subjects } = require("../models");
const { grades } = require("../models/");

router.get("/grades", async (req, res) => {
  try {
    const allGrades = await grades.findAll();
    res.json(allGrades);
  } catch (error) {
    res.json(error);
  }
});
router.post("/newGrade", async (req, res) => {
  const { name } = req.body;

  try {
    const newGradeCreated = await grades.create({ name: name });
    res.json(`New grade has been added successfully ${newGradeCreated}`);
  } catch (err) {
    res.json(err);
  }
});
router.get("/gradeById/:Id", async (req, res) => {
  const id = parseInt(req.params.Id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid grade ID" });
  }

  try {
    const grade = await grades.findByPk(id);

    if (!grade) {
      return res.status(404).json({ error: "Grade not found" });
    }

    const allSubjectsUnderGrades = await subjects.findAll({
      where: { gradeId: id },
    });

    res.json({
      grade,
      allSubjectsUnderGrades,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve the grade" });
  }
});


module.exports = router;
