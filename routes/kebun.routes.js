const express = require('express');
const router = express.Router();
const kebunController = require("../controllers/kebun.controller");


router.get('/', kebunController.getAllKebun);
router.get("/:kode", kebunController.getKebunByEstate);

module.exports = router;