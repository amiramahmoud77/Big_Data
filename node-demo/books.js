const books = [
  { title: "Palace Walk", author: "Naguib Mahfouz", year: 1956, rating: 4.8 },
  { title: "The Days", author: "Taha Hussein", year: 1929, rating: 4.7 },
  { title: "Return of the Spirit", author: "Tawfiq al-Hakim", year: 1933, rating: 4.5 },
  { title: "Utopia", author: "Ahmed Khaled Towfik", year: 2008, rating: 4.0 },
  { title: "The Yacoubian Building", author: "Alaa Al Aswany", year: 2002, rating: 3.9 },
  { title: "Children of the Alley", author: "Naguib Mahfouz", year: 1959, rating: 4.6 },
];

function findByAuthor(author) {
  return books.filter((book) => book.author === author);
}

module.exports = { books, findByAuthor };
