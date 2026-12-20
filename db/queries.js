// db/queries.js

const pool = require("./pool");

async function getAllCategories() {
    const { rows } = await pool.query("SELECT * FROM categories ORDER BY name");
    return rows;
}

async function getCategoryBySlug(slug) {
    const { rows } = await pool.query("SELECT * FROM categories WHERE slug = LOWER($1)", [slug])
    return rows[0];
}

async function getCategorySlug(name) {
    const { rows } = await pool.query("SELECT slug FROM categories WHERE LOWER(name) = LOWER($1)", [name])
    return rows[0];
}

async function getCategoryByName(name) {
    const { rows } = await pool.query("SELECT * FROM categories WHERE LOWER(name) = LOWER($1)", [name])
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
        ORDER BY item_name
        `, [id]);
    return rows;
}

async function getAllWrestlers() {
    const { rows } = await pool.query("SELECT * FROM wrestlers ORDER BY name");
    return rows;
}

async function getWrestlerByName(name) {
    const { rows } = await pool.query("SELECT * FROM wrestlers WHERE LOWER(name) = LOWER($1)", [name])
    return rows[0];
}

async function getAllPromotions() {
    const { rows } = await pool.query("SELECT * FROM promotions ORDER BY name");
    return rows;
}

async function getPromotionByName(name) {
    const { rows } = await pool.query("SELECT * FROM promotions WHERE LOWER(name) = LOWER($1)", [name])
    return rows[0];
}

async function getAllConditions() {
    const { rows } = await pool.query("SELECT * FROM conditions ORDER BY id");
    return rows;
}

async function getConditionByName(name) {
    const { rows } = await pool.query("SELECT * FROM conditions WHERE LOWER(name) = LOWER($1)", [name])
    return rows[0];
}

async function insertItem(name, description, category, wrestler, autographed, promotion, condition, stock, price) {
    await pool.query(`
    INSERT INTO items (name, description, category_id, wrestler_id, autographed, promotion_id, condition_id, stock, price)
        VALUES (
            $1,
            $2,
            (SELECT id FROM categories WHERE LOWER(name) = LOWER($3)),
            (SELECT id FROM wrestlers WHERE LOWER(name) = LOWER($4)),
            $5,
            (SELECT id FROM promotions WHERE LOWER(name) = LOWER($6)),
            (SELECT id FROM conditions WHERE LOWER(name) = LOWER($7)),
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

async function deleteCategory(name) {
    await pool.query(`
        DELETE FROM categories
        WHERE LOWER(name) = LOWER($1)
    `, [name])
}

async function getItembyIdForEdit(id) {
    const { rows } = await pool.query(`
        SELECT
            items.id AS id,
            items.name AS item_name,
            description,
            categories.slug AS category_slug,
            categories.id AS category_id,
            wrestler_id,
            autographed,
            promotion_id,
            condition_id,
            stock,
            price
        FROM items
        LEFT JOIN categories ON items.category_id = categories.id
        WHERE items.id = $1
    `, [id]);
    return rows[0];
}

async function updateItem(id, name, description, category, wrestler, autographed, promotion, condition, stock, price) {
    await pool.query(`
        UPDATE items
        SET
            name = $1,
            description = $2,
            category_id = (SELECT id FROM categories WHERE LOWER(name) = LOWER($3)),
            wrestler_id = (SELECT id FROM wrestlers WHERE LOWER(name) = LOWER($4)),
            autographed = $5,
            promotion_id = (SELECT id FROM promotions WHERE LOWER(name) = LOWER($6)),
            condition_id = (SELECT id FROM conditions WHERE LOWER(name) = LOWER($7)),
            stock = $8,
            price = $9
        WHERE id = $10
    `, [name, description, category, wrestler, autographed, promotion, condition, stock, price, id]);
}

async function getItemById(id) {
    const { rows } = await pool.query(`SELECT * FROM items WHERE id = $1`, [id])
    return rows[0];
}

async function getCategorySlugViaItemId(id) {
    const { rows } = await pool.query(`
        SELECT categories.slug
        FROM items
        LEFT JOIN categories ON items.category_id = categories.id
        WHERE items.id = $1
    `, [id]);
    return rows[0];
}

async function deleteItem(id) {
    await pool.query(`
        DELETE FROM items
        WHERE id = $1
    `, [id])
}

module.exports = {
    getAllCategories,
    getCategoryBySlug,
    getCategorySlug,
    getCategoryByName,
    getCategoryItems,
    getAllWrestlers,
    getWrestlerByName,
    getAllPromotions,
    getPromotionByName,
    getAllConditions,
    getConditionByName,
    insertItem,
    insertCategory,
    updateCategory,
    deleteCategory,
    getItembyIdForEdit,
    updateItem,
    getItemById,
    getCategorySlugViaItemId,
    deleteItem,
}