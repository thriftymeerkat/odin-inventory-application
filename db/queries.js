// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT name FROM category ORDER BY name");
    return rows;
}

module.exports = {
    getAllCategories,
}