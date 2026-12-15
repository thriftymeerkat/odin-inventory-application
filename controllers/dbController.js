// controllers/dbController.js

const links = require("../links/links");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// const validateMessage = [

// ]

async function getAllCategories(req, res) {
    const categories = await db.getAllCategories();
    categories.sort((a, b) => {
        const nameA = a.name.toUpperCase();
        const nameB = b.name.toUpperCase();
        if (nameA < nameB) {
            return -1;
        }
        if (nameA > nameB) {
            return 1;
        }
        return 0;
    });
    res.render("index", {
        title: "Categories",
        links: links,
        categories: categories,
    });
};

module.exports = {
    getAllCategories,
}