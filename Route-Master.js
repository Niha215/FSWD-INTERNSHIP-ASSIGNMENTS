const express = require("express");
const app = express();

app.use(express.json());

// ================= BOOKS =================
let books = [];

// CREATE book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.json(newBook);
});

// READ all books
app.get("/books", (req, res) => {
  res.json(books);
});

// READ one book
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  res.json(book);
});

// UPDATE book
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book);
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex(b => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  books.splice(index, 1);
  res.json({ message: "Book deleted" });
});


// ================= AUTHORS =================
let authors = [];

// CREATE author
app.post("/authors", (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name
  };
  authors.push(newAuthor);
  res.json(newAuthor);
});

// READ all authors
app.get("/authors", (req, res) => {
  res.json(authors);
});

// READ one author
app.get("/authors/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).json({ error: "Author not found" });

  res.json(author);
});

// UPDATE author
app.put("/authors/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).json({ error: "Author not found" });

  author.name = req.body.name || author.name;

  res.json(author);
});

// DELETE author
app.delete("/authors/:id", (req, res) => {
  const index = authors.findIndex(a => a.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Author not found" });

  authors.splice(index, 1);
  res.json({ message: "Author deleted" });
});


// ================= SERVER =================
app.listen(3000, () => {
  console.log("Server running on port 3000");
});