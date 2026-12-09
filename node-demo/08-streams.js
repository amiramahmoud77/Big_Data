const fs = require("fs");

fs.mkdirSync("./output", { recursive: true });

const readStream = fs.createReadStream("./data/welcome.txt", { encoding: "utf8" });
const writeStream = fs.createWriteStream("./output/copy.txt");

readStream.on("data", (chunk) => {
  console.log("New chunk:", chunk.length, "characters");
});

readStream.pipe(writeStream);
