const express = require("express");
const books = require("./books");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the library");
});

app.get("/about", (req, res) => {
  res.send("About the library");
});

app.get("/books", (req, res) => {
  const author = req.query.author;
  if (author) {
    return res.json(books.filter((book) => book.author === author));
  }
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

app.get("/old-books", (req, res) => {
  res.redirect("/books");
});

app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
