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
    const { rows } = await pool.query(`
        SELECT
            items.id AS id,
            items.name AS item_name, 
            description,
            wrestler.name AS wrestler_name,
            autographed,
            promotion.name AS promotion_name,
            condition.name AS condition_name,
            stock,
            price
        FROM items 
        LEFT JOIN wrestler ON items.wrestler_id = wrestler.id
        LEFT JOIN promotion ON items.promotion_id = promotion.id
        LEFT JOIN condition ON items.condition_id = condition.id
        WHERE category_id = $1
        `, [id]);
    return rows;
}

async function getAllWrestlers() {
    const { rows } = await pool.query("SELECT name FROM wrestler ORDER BY name");
    return rows;
}

async function getAllPromotions() {
    const { rows } = await pool.query("SELECT name FROM promotion ORDER BY name");
    return rows;
}

async function getAllConditions() {
    const { rows } = await pool.query("SELECT name FROM condition ORDER BY id");
    return rows;
}

async function insertItem(name, description, category, wrestler, autographed, promotion, condition, stock, price) {
    await pool.query(`
    INSERT INTO items (name, description, category_id, wrestler_id, autographed, promotion_id, condition_id, stock, price)
        VALUES (
            $1,
            $2,
            (SELECT id FROM category WHERE slug = $3),
            (SELECT id FROM wrestler WHERE name = $4),
            $5,
            (SELECT id FROM promotion WHERE name = $6),
            (SELECT id FROM condition WHERE name = $7),
            $8,
            $9
        )
    `, [name, description, category, wrestler, autographed, promotion, condition, stock, price]);
}

async function insertCategory(name, slug) {
    await pool.query(`
        INSERT INTO category (name, slug)
        VALUES (
            $1,
            $2
        )
    `, [name, slug]);
}

module.exports = {
    getAllCategories,
    getCategory,
    getCategoryItems,
    getAllWrestlers,
    getAllPromotions,
    getAllConditions,
    insertItem,
    insertCategory
}