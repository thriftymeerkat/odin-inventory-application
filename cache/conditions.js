// cache/conditions.js

const db = require("../db/queries");

let conditions = [];

async function loadConditions() {
    conditions = await db.getAllConditions();
}

function getConditions() {
    return conditions;
}

module.exports = {
    loadConditions,
    getConditions,
};