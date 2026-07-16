const express = require('express');
const router = express.Router();
const kebunController = require("../controller/kebun.controllers")


router.get('/', kebunController.getAllKebun);

module.exports = router;