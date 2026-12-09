const { books, findByAuthor } = require("./books");

console.log("Total books:", books.length);
console.log(findByAuthor("Naguib Mahfouz"));
