// controllers/dbController.js

const links = require("../links/links");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// const validateMessage = [

// ]

async function getAllCategories(req, res) {
    const categories = await db.getAllCategories();
    res.render("index", {
        title: "Categories",
        links: links,
        categories: categories,
    });
};

module.exports = {
    getAllCategories,
}