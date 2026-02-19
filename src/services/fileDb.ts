import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../../data/books.json");

export function readBooks() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function writeBooks(books: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
}
