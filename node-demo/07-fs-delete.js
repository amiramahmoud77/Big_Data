const fs = require("fs");

if (fs.existsSync("./output/report.txt")) {
  fs.unlink("./output/report.txt", () => {
    console.log("File deleted");
  });
} else {
  console.log("Nothing to delete");
}
