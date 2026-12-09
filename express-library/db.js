const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");
let db;

async function connectToDb() {
  await client.connect();
  db = client.db("library");
  console.log("Connected to MongoDB");
}

function getDb() {
  return db;
}

module.exports = { connectToDb, getDb };
