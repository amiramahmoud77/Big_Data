console.log("The library opens in 2.5 seconds...");

setTimeout(() => {
  console.log("The library is open");
}, 2500);

let count = 0;
const timer = setInterval(() => {
  count++;
  console.log("Visitor number " + count);
  if (count === 3) {
    clearInterval(timer);
    console.log("No more visitors");
  }
}, 1000);
