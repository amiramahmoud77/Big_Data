const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from the library");
});

server.listen(3000, "localhost", () => {
  console.log("Listening for requests on port 3000");
});
