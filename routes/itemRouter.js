// routes/categoryRouter.js
const { Router } = require("express");
const itemRouter = Router();
const dbController = require("../controllers/dbController");

itemRouter.get("/edit/item/:itemId", dbController.getEditItem);
itemRouter.post("/edit/item/:itemId", dbController.editItemPost);

module.exports = itemRouter;
