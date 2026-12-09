const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

const books = [];

app.post("/books", (req, res) => {
  const book = req.body;
  books.push(book);
  res.status(201).json(book);
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
