const express = require("express");
const router = express.Router();
const {
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    getUsers,
    updateUserStatus,
} = require("../controller/user");
const { protect } = require("../middleware/authMiddleware");

// router.use(protect);

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.put("/:id/status", updateUserStatus);
router.delete("/:id", deleteUser);

module.exports = router;
