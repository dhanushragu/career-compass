const express = require("express");

const router = express.Router();

const {
  saveAssessment,
  getLatestAssessment
} = require("../controllers/assessmentController");

const authMiddleware = require("../middleware/authMiddleware");


router.post(
  "/save",
  authMiddleware,
  saveAssessment
);


router.get(
  "/latest",
  authMiddleware,
  getLatestAssessment
);


module.exports = router;