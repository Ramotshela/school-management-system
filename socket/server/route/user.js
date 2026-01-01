const express = require("express");
const { user } = require("../models");
const router = express.Router();
const { sign } = require("jsonwebtoken");
const { verifyToken } = require("../middleware/middleware");

router.post("/login", async (req, res) => {
  const { name, password, role } = req.body;
  try {
    const login = await user.findOne({
      where: { name: name, password: password, role: role },
    });
    if (login) {
      const generateAccessToken = sign(
        { name: login.name, id: login.id, role: login.role },
        "secretkey"
      );
      res.status(200).json(generateAccessToken);
    } else {
      res.json("Invalid");
    }
  } catch {
    res.json(Error);
  }
});
router.post("/register", async (req, res) => {
  const { name, password, role } = req.body;
  const checkIfExists = await user.findOne({ where: { name: name } });
  if (!checkIfExists) {
    await user.create({ name: name, password: password, role: role });
    res.json({ name: name, password: password, role: role });
  } else {
    res.json("user already exist");
  }
});
router.get('/auth',verifyToken,(req,res)=>{
  res.json(req.user)
})

module.exports = router;
