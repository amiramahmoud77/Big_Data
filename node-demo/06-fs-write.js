const fs = require("fs");

if (!fs.existsSync("./output")) {
  fs.mkdirSync("./output");
  console.log("Folder created");
}

fs.writeFile("./output/report.txt", "Total books: 6", () => {
  console.log("File written");
});
