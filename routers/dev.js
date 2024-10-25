const express = require("express");
const router = express.Router();

// const { protect, authorize } = require('../middleware/authMiddleware');

// router.get('/admin-dashboard', protect, authorize(['Admin']), (req, res) => {
//   res.status(200).json({ message: 'Welcome, Admin' });
// });

router.get("/", (_, res) => {
    res.status(200).json({ message: "dev" });
});

module.exports = router;
