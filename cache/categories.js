// cache/categories.js

const db = require("../db/queries");

let categories = [];

async function loadCategories() {
    categories = await db.getAllCategories();
}

function getCategories() {
    return categories;
}

module.exports = {
    loadCategories,
    getCategories,
};