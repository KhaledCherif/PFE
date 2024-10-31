const express = require("express");
const router = express.Router();
const {
    createInitialApplication,
    completeApplication,
    addScoreToApplication,
    getApplicationById,
    deleteApplication,
    getApplicationsByJobOffer,
    pointApplication,
    acceptApplication,
    getApplicationsByDate,
} = require("../controller/application");
// const { protect } = require("../middleware/authMiddleware");

// router.use(protect);

// Create application with minimal fields
router.post("/initial", createInitialApplication);

// Complete application with all fields
router.put("/:id", completeApplication);

// Add score to application and update moyenne
router.put("/:id/scores", addScoreToApplication);

// Get all applications for a job offer, sorted by moyenne
router.get("/:jobOfferId/applications", getApplicationsByJobOffer);

// Get Schedule
router.get("/schedule", getApplicationsByDate);

// Get single application by id
router.get("/:id", getApplicationById);

// Delete application by id
router.delete("/:id", deleteApplication);

// Point a date of interview to an application
router.put("/:id/point", pointApplication);

// Accept an application
router.put("/:id/accept", acceptApplication);

module.exports = router;
