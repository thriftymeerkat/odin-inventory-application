// customValidations.js

const db = require("../db/queries");

async function isValidCategory(category) {
    const result = await db.getCategoryByName(category);
    if (!result) {
        throw new Error("Invalid Category.");
    }
    return true;
}

async function isValidWrestler(wrestler) {
    const result = await db.getWrestlerByName(wrestler);
    if (!result) {
        throw new Error("Invalid Wrestler.");
    }
    return true;
}

async function isValidPromotion(promotion) {
    const result = await db.getPromotionByName(promotion);
    if (!result) {
        throw new Error("Invalid Promotion.");
    }
    return true;
}

async function isValidCondition(condition) {
    const result = await db.getConditionByName(condition);
    if (!result) {
        throw new Error("Invalid Condition.");
    }
    return true;
}

async function isCategoryNameTaken(category) {
    const result = await db.getCategoryByName(category);
    if (result) {
        throw new Error("Category already exists.");
    }
    return true;
}

async function isValidItem(id) {
    const result = await db.getItemById(id)
    if (!result) {
        throw new Error("Invalid item.");
    }
    return true;
}

module.exports = {
    isValidCategory,
    isValidWrestler,
    isValidPromotion,
    isValidCondition,
    isCategoryNameTaken,
    isValidItem,
}