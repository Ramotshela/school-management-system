const express = require("express");
const router = express.Router();
const { variation } = require("../models");
const classList = require("../models/classList");


router.post("/newVariation", async (req, res) => {
  const { name, subjectId } = req.body;
  await variation.create({ name:name, subjectId:subjectId});
  res.json("Successfully created");
});
router.get('/class-list/:Id',(req,res)=>{

})
router.post("/variation/:Id", (req, res) => {
  const {subject,number,
     name, grade} = req.body;
  const { Id } = req.params;
  try {
    const createClassList = classList.create({
      name: name,
      number:number,
      subject:subject,
      grade: grade,
      variationId: Id,
    });
    res.json(createClassList);
  } catch (error) {
    res.json("error trying to create student");
  }
});

module.exports = router;