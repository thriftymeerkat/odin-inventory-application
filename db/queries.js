// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT name FROM category ORDER BY name");
    return rows;
}

async function getCategoryId(name) {
    const { rows } = await pool.query("SELECT id FROM category WHERE name = $1", [name])
    return rows[0];
}

async function getCategoryItems(id) {
    const { rows } = await pool.query("SELECT * FROM items WHERE category_id = $1", [id]);
    return rows;
}

module.exports = {
    getAllCategories,
    getCategoryId,
    getCategoryItems,
}