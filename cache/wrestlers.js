// cache/wrestlers.js

const db = require("../db/queries");

let wrestlers = [];

async function loadWrestlers() {
    wrestlers = await db.getAllWrestlers();
}

function getWrestlers() {
    return wrestlers;
}

module.exports = {
    loadWrestlers,
    getWrestlers,
};