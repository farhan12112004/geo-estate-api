const express = require('express');
const IndexRouter = express.Router();

module.exports = IndexRouter;

indexRouter.get('/', (req, res)=>{
    res.send("Geo Estate API");
})