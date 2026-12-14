// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT name FROM category");
    return rows;
}

module.exports = {
    getAllCategories,
}