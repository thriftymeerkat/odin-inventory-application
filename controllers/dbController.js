// controllers/dbController.js

const links = require("../links/links");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// const validateMessage = [

// ]

function capitalise(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

async function getAllCategories(req, res) {
    const categories = await db.getAllCategories();
    res.render("index", {
        title: "Categories",
        links: links,
        categories: categories,
    });
};

async function getCategory(req, res, next) {
    let { categoryName } = req.params;
    categoryName = capitalise(categoryName);

    const categoryId = await db.getCategoryId(categoryName);

    if (!categoryId) {
        return next(new CustomNotFoundError("Category not found!"))
    }

    const items = await db.getCategoryItems(categoryId.id);

    res.render("category", {
        title: categoryName,
        links: links,
        items: items,
    })
}

module.exports = {
    getAllCategories,
    getCategory,
}