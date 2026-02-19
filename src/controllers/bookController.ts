import { Request, Response } from "express";
import { readBooks, writeBooks } from "../services/fileDb";

export const getHome = (req: Request, res: Response) => {
  res.render("home");
};

export const getBooks = (req: Request, res: Response) => {
  const books = readBooks();
  res.render("books", { books });
};

export const searchBooks = (req: Request, res: Response) => {
  const name = (req.query.name as string) || "";
  const books = readBooks();

  const filtered = books.filter((book: any) =>
    (book.name || "").toLowerCase().includes(name.toLowerCase())
  );

  res.render("search", { books: filtered });
};

export const addBook = (req: Request, res: Response) => {
  const books = readBooks();
  const { name, price } = req.body;

  if (!name) {
    return res.status(400).send("Book name is required");
  }

  const newId =
    books.length > 0
      ? books[books.length - 1].id + 1
      : 1;

  const newBook = {
    id: newId,
    name: name.trim(),
    price: Number(price) || 0
  };

  books.push(newBook);
  writeBooks(books);

  res.redirect("/books");
};