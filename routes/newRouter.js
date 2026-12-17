// routes/newRouter.js
const { Router } = require("express");
const newRouter = Router();
const dbController = require("../controllers/dbController");

newRouter.get("/new", dbController.createGet);
newRouter.get("/new/item", dbController.createItemGet);
newRouter.get("/new/category", dbController.createCategoryGet);
newRouter.post("/new/item", dbController.createItemPost);
newRouter.post("/new/category", dbController.createCategoryPost);

module.exports = newRouter;