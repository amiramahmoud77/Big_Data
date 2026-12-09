const { connectToDb, getDb } = require("./db");

async function main() {
  await connectToDb();
  const count = await getDb().collection("books").countDocuments();
  console.log("Books in the database:", count);
  process.exit(0);
}

main().catch((err) => {
  console.log("Could not connect:", err.message);
  process.exit(1);
});
