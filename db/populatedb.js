#! /usr/bin/env node
require("dotenv").config();

const { Client } = require("pg");

// Placeholder for when inserting initial dummy data
// const SQL = `

// `;

async function main() {
  console.log("Seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done");
}

main();
