const express = require("express");
const router = express.Router();
const {
    createJobOffer,
    getJobOffers,
    getJobOfferById,
    updateJobOffer,
    deleteJobOffer,
} = require("../controller/jobOffer");
const { protect } = require("../middleware/authMiddleware");

// router.use(protect);

router.post("/", createJobOffer);
router.get("/", getJobOffers);
router.get("/:id", getJobOfferById);
router.put("/:id", updateJobOffer);
router.delete("/:id", deleteJobOffer);

module.exports = router;
