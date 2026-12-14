// routers/indexRouter.js
const { Router } = require("express");
const dbRouter = Router();
const dbController = require("../controllers/dbController");

dbRouter.get("/", dbController.getAllCategories);

module.exports = dbRouter;