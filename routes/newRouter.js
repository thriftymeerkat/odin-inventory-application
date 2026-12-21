// routes/newRouter.js
const { Router } = require("express");
const newRouter = Router();
const dbController = require("../controllers/dbController");

newRouter.get("/", dbController.createGet);
newRouter.get("/item", dbController.createItemGet);
newRouter.get("/category", dbController.createCategoryGet);
newRouter.post("/item", dbController.createItemPost);
newRouter.post("/category", dbController.createCategoryPost);

module.exports = newRouter;