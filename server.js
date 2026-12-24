import express from "express";
import { books } from "./data/books.js"

const app = express();
const PORT = 3000;
app.use(express.json())

let nextId = books.length + 1

app.get("/", (req, res) => {
    res.send("Welcome to the library.")
});

app.get("/api/books", (req, res) => {
    res.json(books)
})

app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id)
    const book = books.find((b) => b.id === id)

    if (!book) {
        return res.status(404).json({ error: `No book with id ${id}` })
    }

    res.json(book)
})

app.post("/api/books", (req, res) => {
    const { name, author, genre = [], pages, isbn13, onLoan } = req.body
    
    // if

    const book = { id: nextId++, name: name, author: author, genre: genre, pages: pages, isbn13: isbn13, onLoan: onLoan }
    books.push(book)

    res.status(201).json(book)
})

// app.put or app.patch?

app.delete("/api/books/:id", (req, res) => {
    const id = Number(req.params.id)

    res.send("Work in progress")
})

app.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`)
})