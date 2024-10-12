const express = require("express");
const router = express.Router();
const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getApplicationsByJobOfferId,
} = require("../controller/application");
const { protect } = require("../middleware/authMiddleware");

router.post("/", createApplication);
router.get("/", protect, getApplications);
router.get("/:id", protect, getApplicationById);
router.put("/:id", protect, updateApplication);
router.delete("/:id", protect, deleteApplication);
router.get("/job-offer/:jobOfferId", getApplicationsByJobOfferId);

module.exports = router;
