const express = require("express");
const app = express();
const indexRouter = require("../routes");

module.exports = app;

app.use('/api',indexRouter);