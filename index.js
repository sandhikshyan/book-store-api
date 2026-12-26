const express = require("express");
const app = express();
const PORT = 8000;
app.use(express.json())


const books = [
  { id:1, bookTitle : 'Book One', bookAuthor : 'Author One' },
  { id:2, bookTitle : 'Book Two', bookAuthor : 'Author Two' },
]

app.get('/books', (req, res) => {
  res.status(200).json(books);
})

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((e) => e.id === id);

  if (!book) return res.status(404).json({ error: "This Book does not exist in the database." });

  return res.status(200).json(book)
})

app.post('/books', (req, res) => {
  const id = books.length + 1;
  const { bookTitle, bookAuthor } = req.body;

  if (!bookTitle || bookTitle === '') return res.status(400).json({
    error: "Title is required",
  })

  if (!bookAuthor || bookAuthor === '') return res.status(400).json({
    error: 'Author is required',
  })
  const book = { id, bookTitle, bookAuthor };
  books.push(book);

  res.json({
    message: "Book written"
  })
})

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((e) => e.id === id);
  if (!book) return res.status(404).json({ error: "This Book does not exist in the database." });
  books.splice(book.id, 1);
  return res.status(201).json({ message: `Book with id: ${book.id} deleted successfully` });
})


app.listen(PORT, () => { console.log(`Application server is running at port ${PORT}`) });
