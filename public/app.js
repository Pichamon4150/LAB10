function renderBooks(books) {
  const listDiv = document.getElementById("book-list");
  listDiv.innerHTML = "";

  if (books.length === 0) {
    listDiv.textContent = "No books found";
    return;
  }

  books.forEach(book => {
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.gap = "10px";
    row.style.alignItems = "center";
    row.style.marginBottom = "6px";

    const text = document.createElement("span");
    text.textContent = `${book.bookNo}: ${book.bookName}`;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "delete-btn";

    btn.onclick = async () => {
      await fetch(`/books/${book.bookNo}`, {
        method: "DELETE"
      });
      loadBooks(); // reload list
    };

    row.appendChild(text);
    row.appendChild(btn);
    listDiv.appendChild(row);
  });
}

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  renderBooks(books);
}

async function searchBooks() {
  const q = document.getElementById("search").value;

  const res = await fetch(`/books/search?q=${encodeURIComponent(q)}`);
  const books = await res.json();

  renderBooks(books);
}

window.addEventListener("DOMContentLoaded", loadBooks);