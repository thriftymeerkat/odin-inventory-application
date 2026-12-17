// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT * FROM categories ORDER BY name");
    return rows;
}

async function getCategory(slug) {
    const { rows } = await pool.query("SELECT * FROM categories WHERE slug = $1", [slug])
    return rows[0];
}

async function getCategoryItems(id) {
    const { rows } = await pool.query(`
        SELECT
            items.id AS id,
            items.name AS item_name, 
            description,
            wrestlers.name AS wrestler_name,
            autographed,
            promotions.name AS promotion_name,
            conditions.name AS condition_name,
            stock,
            price
        FROM items 
        LEFT JOIN wrestlers ON items.wrestler_id = wrestlers.id
        LEFT JOIN promotions ON items.promotion_id = promotions.id
        LEFT JOIN conditions ON items.condition_id = conditions.id
        WHERE category_id = $1
        `, [id]);
    return rows;
}

async function getAllWrestlers() {
    const { rows } = await pool.query("SELECT name FROM wrestlers ORDER BY name");
    return rows;
}

async function getAllPromotions() {
    const { rows } = await pool.query("SELECT name FROM promotions ORDER BY name");
    return rows;
}

async function getAllConditions() {
    const { rows } = await pool.query("SELECT name FROM conditions ORDER BY id");
    return rows;
}

async function insertItem(name, description, category, wrestler, autographed, promotion, condition, stock, price) {
    await pool.query(`
    INSERT INTO items (name, description, category_id, wrestler_id, autographed, promotion_id, condition_id, stock, price)
        VALUES (
            $1,
            $2,
            (SELECT id FROM categories WHERE slug = $3),
            (SELECT id FROM wrestlers WHERE name = $4),
            $5,
            (SELECT id FROM promotions WHERE name = $6),
            (SELECT id FROM conditions WHERE name = $7),
            $8,
            $9
        )
    `, [name, description, category, wrestler, autographed, promotion, condition, stock, price]);
}

async function insertCategory(name, slug) {
    await pool.query(`
        INSERT INTO categories (name, slug)
        VALUES (
            $1,
            $2
        )
    `, [name, slug]);
}

async function updateCategory(id, name, slug) {
    await pool.query(`
        UPDATE categories
        SET name = $1, slug = $2
        WHERE id = $3
    `, [name, slug, id])
}

module.exports = {
    getAllCategories,
    getCategory,
    getCategoryItems,
    getAllWrestlers,
    getAllPromotions,
    getAllConditions,
    insertItem,
    insertCategory,
    updateCategory,
}