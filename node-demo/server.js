const http = require("http");
const fs = require("fs");
const { books } = require("./books");

function sendFile(res, path, status) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html");
  fs.readFile(path, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end("Server error");
      return;
    }
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  switch (req.url) {
    case "/":
      sendFile(res, "./views/index.html", 200);
      break;
    case "/about":
      sendFile(res, "./views/about.html", 200);
      break;
    case "/about-us":
      res.statusCode = 301;
      res.setHeader("Location", "/about");
      res.end();
      break;
    case "/books":
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(books));
      break;
    default:
      sendFile(res, "./views/404.html", 404);
  }
});

server.listen(3000, "localhost", () => {
  console.log("Library server running on http://localhost:3000");
});
