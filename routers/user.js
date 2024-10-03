const express = require("express");
const router = express.Router();
const { GetUsers } = require("../controller/user");

router.get("/users", GetUsers);

module.exports = router;
