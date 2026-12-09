const list = document.getElementById("list");
const form = document.getElementById("form");
const H = { "Content-Type": "application/json" };

// READ
async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  list.innerHTML = books.map(b => `<li>${b.title} (${b.year})
    <button data-act="edit" data-id="${b._id}">Edit</button>
    <button data-act="del" data-id="${b._id}">Delete</button>
  </li>`).join("");
}

// CREATE
form.onsubmit = async (e) => {
  e.preventDefault();
  await fetch("/books", { method: "POST", headers: H,
    body: JSON.stringify({ title: title.value,
      author: author.value, year: year.value }) });
  form.reset();
  loadBooks();
};

// UPDATE
async function edit(id) {
  const y = prompt("New year?");
  if (y) await fetch("/books/" + id, { method: "PATCH", headers: H,
    body: JSON.stringify({ year: Number(y) }) });
  loadBooks();
}

// DELETE
async function remove(id) {
  await fetch("/books/" + id, { method: "DELETE" });
  loadBooks();
}
list.onclick = (e) => {
  const id = e.target.dataset.id;
  if (e.target.dataset.act === "edit") edit(id);
  if (e.target.dataset.act === "del") remove(id);
};

loadBooks();
