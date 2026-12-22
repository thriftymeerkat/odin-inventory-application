// routes/categoryRouter.js
const { Router } = require("express");
const itemRouter = Router();
const dbController = require("../controllers/dbController");

itemRouter.get("/:itemId/update", dbController.getEditItem);
itemRouter.post("/:itemId/update", dbController.editItemPost);
itemRouter.post("/:itemId/delete", dbController.deleteItemPost);

module.exports = itemRouter;
