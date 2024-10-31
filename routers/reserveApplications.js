const express = require("express");
const router = express.Router();
const {
    getReserveApplications,
    deleteReserveApplication,
    createOrAddReserveApplication,
    getReserveApplicationByTitleAndTag,
    getReserveApplicationById,
    acceptReservedApplication,
} = require("../controller/reserveApplication");

router.post("/", createOrAddReserveApplication);
router.get("/", getReserveApplications);
router.get("/:title", getReserveApplicationByTitleAndTag);
router.get("/:id", getReserveApplicationById);
router.put("/:id/accept", acceptReservedApplication);
router.delete("/:id", deleteReserveApplication);

module.exports = router;
