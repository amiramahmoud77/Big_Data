const rating = 4.5;

if (rating >= 4.5) {
  console.log("Excellent book");
} else {
  console.log("Good book");
}

const titles = ["Palace Walk", "The Days", "Utopia"];

for (let i = 0; i < titles.length; i++) {
  console.log(i + 1, titles[i]);
}

titles.forEach((title) => {
  console.log("Title:", title);
});
