const express = require('express');
const router = express.Router();
const kebunRouter = require("../routes/kebun.routes")

module.exports = router;

router.use("/kebun", kebunRouter)