import express from "express";
import path from "path";
import {
  getHome,
  getBooks,
  searchBooks,
  addBook
} from "./controllers/bookController";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", getHome);
app.get("/books", getBooks);
app.get("/books/search", searchBooks);
app.post("/books", addBook);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});