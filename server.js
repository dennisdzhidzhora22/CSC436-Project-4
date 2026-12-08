import express from "express";
import { books } from "./data/books.js"

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Welcome to the library.")
});

app.get("/api/books", (req, res) => {
    res.json(books)
})

app.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`)
})