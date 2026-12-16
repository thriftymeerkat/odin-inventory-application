// routes/categoryRouter.js
const { Router } = require("express");
const categoryRouter = Router();
const dbController = require("../controllers/dbController");

categoryRouter.get("/category/:categorySlug", dbController.getCategoryItems);

module.exports = categoryRouter;
