// routes/categoryRouter.js
const { Router } = require("express");
const categoryRouter = Router();
const dbController = require("../controllers/dbController");

categoryRouter.get("/:categorySlug", dbController.getCategoryItems);
categoryRouter.post("/:categorySlug/update", dbController.updateCategory);
categoryRouter.post("/:categorySlug/delete", dbController.deleteCategory);

module.exports = categoryRouter;
