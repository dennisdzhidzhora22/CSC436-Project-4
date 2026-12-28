import { Router } from "express"
import * as books from "../services/books.ts"
import type { NewBook, BookChanges } from "../services/books.ts"
import { checkId, validateBook } from "../middleware/validate.ts"
import { notFoundMessage } from "../utils/messages.ts"

const router = Router()

// GET /api/books
router.get("/", async (req, res) => {
    const data = await books.listBooks()
    res.json(data)
})

// GET /api/books/:id
router.get("/:id", checkId, async (req, res) => {
    const book = await books.getBook(Number(req.params.id));
    if (!book) return res.status(404).json(notFoundMessage(req.params.id));
    res.json(book)
})

// POST /api/books
router.post("/", validateBook, async (req, res) => {
    const { name, author, pages, genre = [] } = req.body
    const newBook: NewBook = { name: name.trim(), author: author.trim(), pages, genre }
    const saved = await books.createBook(newBook)
    res.status(201).json(saved)
})

export default router