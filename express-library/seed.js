const { connectToDb, getDb } = require("./db");

async function seed() {
  await connectToDb();
  const books = getDb().collection("books");
  await books.drop().catch(() => {});
  const result = await books.insertMany([
    { title: "Palace Walk", author: "Naguib Mahfouz", year: 1956, rating: 4.8, copies: 3, genres: ["novel", "history"], publisher: { name: "Cairo Books", country: "Egypt" } },
    { title: "The Days", author: "Taha Hussein", year: 1929, rating: 4.7, copies: 2, genres: ["biography", "history"], publisher: { name: "Nile Press", country: "Egypt" } },
    { title: "Return of the Spirit", author: "Tawfiq al-Hakim", year: 1933, rating: 4.5, copies: 4, genres: ["novel", "drama"], publisher: { name: "Beirut Books", country: "Lebanon" } },
    { title: "Utopia", author: "Ahmed Khaled Towfik", year: 2008, rating: 4.0, copies: 1, genres: ["novel", "science fiction"], publisher: { name: "Cairo Books", country: "Egypt" } },
    { title: "The Yacoubian Building", author: "Alaa Al Aswany", year: 2002, rating: 3.9, copies: 2, genres: ["novel", "drama"], publisher: { name: "Beirut Books", country: "Lebanon" } },
    { title: "Children of the Alley", author: "Naguib Mahfouz", year: 1959, rating: 4.6, copies: 2, genres: ["novel", "history"], publisher: { name: "Nile Press", country: "Egypt" } },
  ]);
  console.log("Inserted books:", result.insertedCount);
  process.exit(0);
}

seed().catch((err) => {
  console.log("Seed failed:", err.message);
  process.exit(1);
});
