const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  res.setHeader("Content-Type", "text/html");
  res.write("<h1>Welcome to the library</h1>");
  res.write("<p>Look at the terminal to see the request</p>");
  res.end();
});

server.listen(3000, "localhost", () => {
  console.log("Listening for requests on port 3000");
});
