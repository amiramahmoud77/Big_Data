const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
const url = process.env.MONGO_URL || "mongodb://localhost:27017";
const client = new MongoClient(url, { authSource: "admin" });
let books;

app.use(express.json());
app.use(express.static("public"));
app.get("/health", (req, res) => res.send("ok"));

const SEED = [
  { title: "Palace Walk", author: "Naguib Mahfouz", year: 1956 },
  { title: "The Days", author: "Taha Hussein", year: 1929 },
  { title: "Return of the Spirit", author: "Tawfiq al-Hakim", year: 1933 },
  { title: "Utopia", author: "Ahmed Khaled Tawfik", year: 2008 },
  { title: "The Yacoubian Building", author: "Alaa Al Aswany", year: 2002 },
  { title: "Children of the Alley", author: "Naguib Mahfouz", year: 1959 }
];

// READ all
app.get("/books", async (req, res) => {
  const all = await books.find().toArray();
  res.json(all);
});

// READ one
app.get("/books/:id", async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) return res.sendStatus(400);
  const book = await books.findOne({ _id: new ObjectId(id) });
  if (!book) return res.sendStatus(404);
  res.json(book);
});

// CREATE
app.post("/books", async (req, res) => {
  const b = req.body;
  if (!b.title) return res.sendStatus(400);
  await books.insertOne({
    title: b.title, author: b.author, year: Number(b.year)
  });
  res.sendStatus(201);
});

// UPDATE
app.patch("/books/:id", async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) return res.sendStatus(400);
  const r = await books.updateOne(
    { _id: new ObjectId(id) }, { $set: req.body });
  if (r.matchedCount === 0) return res.sendStatus(404);
  res.sendStatus(200);
});

// DELETE
app.delete("/books/:id", async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) return res.sendStatus(400);
  const r = await books.deleteOne({ _id: new ObjectId(id) });
  if (r.deletedCount === 0) return res.sendStatus(404);
  res.sendStatus(200);
});

async function start() {
  await client.connect();
  books = client.db("library").collection("books");
  if ((await books.countDocuments()) === 0) {
    await books.insertMany(SEED);
  }
  app.listen(process.env.PORT || 3000);
  console.log("Server is running");
}
start().catch((err) => { console.error(err); process.exit(1); });
