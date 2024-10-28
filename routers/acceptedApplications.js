const express = require("express");
const router = express.Router();
const {
    getAcceptedApplications,
    deleteAcceptedApplication,
    createOrAddAcceptedApplication,
    getAcceptedApplicationByTitleAndTag,
    getAcceptedApplicationById,
} = require("../controller/acceptedApplication");

router.post("/", createOrAddAcceptedApplication);
router.get("/", getAcceptedApplications);
router.get("/:title", getAcceptedApplicationByTitleAndTag);
router.get("/:id", getAcceptedApplicationById);
router.delete("/:id", deleteAcceptedApplication);

module.exports = router;
