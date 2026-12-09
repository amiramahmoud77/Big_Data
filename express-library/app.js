const express = require("express");
const { ObjectId } = require("mongodb");
const { connectToDb, getDb } = require("./db");

const app = express();
app.use(express.json());

function books() {
  return getDb().collection("books");
}

app.get("/books", async (req, res) => {
  try {
    const filter = {};
    if (req.query.author) {
      filter.author = req.query.author;
    }

    let cursor = books().find(filter).sort({ title: 1 });
    if (req.query.page !== undefined) {
      cursor = cursor.skip(Number(req.query.page) * 3).limit(3);
    }

    res.status(200).json(await cursor.toArray());
  } catch (err) {
    res.status(500).json({ error: "Could not fetch the books" });
  }
});

app.get("/books/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Not a valid book id" });
  }
  try {
    const book = await books().findOne({ _id: new ObjectId(req.params.id) });
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch the book" });
  }
});

app.post("/books", async (req, res) => {
  try {
    const result = await books().insertOne(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: "Could not add the book" });
  }
});

app.patch("/books/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Not a valid book id" });
  }
  try {
    const result = await books().updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: "Could not update the book" });
  }
});

app.delete("/books/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Not a valid book id" });
  }
  try {
    const result = await books().deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: "Could not delete the book" });
  }
});

connectToDb()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("Could not connect to MongoDB:", err.message);
  });
