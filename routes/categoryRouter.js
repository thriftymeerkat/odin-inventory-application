// routes/categoryRouter.js
const { Router } = require("express");
const categoryRouter = Router();
const dbController = require("../controllers/dbController");

categoryRouter.get("/category/:categorySlug", dbController.getCategoryItems);
categoryRouter.post("/category/:categorySlug", dbController.updateCategory);

module.exports = categoryRouter;
