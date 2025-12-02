const express = require("express");
const router = express.Router();

const {
  getUserById,
  awardStars,
  getAllUsers,
} = require("../controllers/userController");

router.get("/:id", getUserById);
router.post("/:id/award", awardStars);
router.get("/"), getAllUsers;

module.exports = router;
