// routes/categoryRouter.js
const { Router } = require("express");
const itemRouter = Router();
const dbController = require("../controllers/dbController");

itemRouter.get("/:itemId/edit", dbController.getEditItem);
itemRouter.post("/:itemId/edit", dbController.editItemPost);
itemRouter.post("/:itemId/delete", dbController.deleteItemPost);

module.exports = itemRouter;
