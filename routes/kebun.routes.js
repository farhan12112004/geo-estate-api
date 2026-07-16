const express = require('express');
const router = express.Router();
const kebunController = require("../controllers/kebun.controller");


router.get('/', kebunController.getAllKebun);

module.exports = router;