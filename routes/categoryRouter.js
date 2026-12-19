// routes/categoryRouter.js
const { Router } = require("express");
const categoryRouter = Router();
const dbController = require("../controllers/dbController");

categoryRouter.get("/category/:categorySlug", dbController.getCategoryItems);
categoryRouter.post("/update/category/:categorySlug", dbController.updateCategory);
categoryRouter.post("/delete/category/:categorySlug", dbController.deleteCategory);

module.exports = categoryRouter;
