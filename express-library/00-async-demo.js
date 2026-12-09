function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("start");
  await wait(1000);
  console.log("after 1 second");
}

main();
console.log("this prints first");
