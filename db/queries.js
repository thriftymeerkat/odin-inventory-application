// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT name, slug FROM category ORDER BY name");
    return rows;
}

async function getCategory(slug) {
    const { rows } = await pool.query("SELECT * FROM category WHERE slug = $1", [slug])
    return rows[0];
}

async function getCategoryItems(id) {
    const { rows } = await pool.query("SELECT * FROM items WHERE category_id = $1", [id]);
    return rows;
}

module.exports = {
    getAllCategories,
    getCategory,
    getCategoryItems,
}