const fs = require("fs");

fs.readFile("./data/welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err.message);
    return;
  }
  console.log(data);
});

console.log("This line runs first");
