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

async function getCategoryItems(req, res, next) {;
    const { categorySlug } = req.params;
    const category = await db.getCategory(categorySlug);

    if (!category) {
        return next(new CustomNotFoundError("Category not found!"))
    }

    const items = await db.getCategoryItems(category.id);

    res.render("category", {
        title: category.name,
        links: links,
        items: items,
    });
};

async function createGet(req, res) {
    const forms = [
        {
            name: "Item",
            slug: "item",
        },
        {
            name: "Category",
            slug: "category",
        }
    ]

    res.render("new", {
        title: "New",
        links: links,
        forms: forms,
    });
};

async function createItemGet(req, res) {
    res.render("newItem", {
        title: "New Item",
        links: links,
    });
}

async function createCategoryGet(req, res) {
    res.render("newCategory", {
        title: "New Category",
        links: links,
    });
}

module.exports = {
    getAllCategories,
    getCategoryItems,
    createGet,
    createItemGet,
    createCategoryGet,
}