// cache/promotions.js

const db = require("../db/queries");

let promotions = [];

async function loadPromotions() {
    promotions = await db.getAllPromotions();
}

function getPromotions() {
    return promotions;
}

module.exports = {
    loadPromotions,
    getPromotions,
};