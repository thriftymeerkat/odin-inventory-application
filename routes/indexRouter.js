// routes/indexRouter.js
const { Router } = require("express");
const indexRouter = Router();
const dbController = require("../controllers/dbController");

indexRouter.get("/", dbController.getAllCategories);

module.exports = indexRouter;