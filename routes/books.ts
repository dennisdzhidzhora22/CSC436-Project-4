import { Router } from "express"
import * as books from "../services/books.ts"
import type { NewBook, BookChanges, BookFilters } from "../services/books.ts"
import { checkId, validateBook, validateBookPatch, validateBookFilters } from "../middleware/validate.ts"
import { notFoundMessage } from "../utils/messages.ts"

const router = Router()

// GET /api/books with optional filter: name, author, maxPages, on_loan, genre
router.get("/", validateBookFilters, async (req, res) => {
    const { name, author, maxPages, on_loan, genre } = req.query
    const filters: BookFilters = {}

    // Build filter
    if (typeof name === "string") filters.name = name.trim()
    if (typeof author === "string") filters.author = author.trim()
    if (maxPages !== undefined) filters.maxPages = Number(maxPages)
    if (on_loan !== undefined) filters.on_loan = on_loan === "true"
    if (genre !== undefined) filters.genre = [genre].flat() as string[]

    const list = await books.listBooks(filters)
    res.json(list)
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

// PATCH /api/books/:id
router.patch("/:id", checkId, validateBookPatch, async (req, res) => {
    const { name, author, pages, on_loan, genre } = req.body
    const changes: BookChanges = {}

    if (name !== undefined) changes.name = name.trim()
    if (author !== undefined) changes.author = author.trim()
    if (pages !== undefined) changes.pages = pages
    if (on_loan !== undefined) changes.on_loan = on_loan
    if (genre !== undefined) changes.genre = genre

    const updated = await books.updateBook(Number(req.params.id), changes)
    if (!updated) return res.status(404).json(notFoundMessage(req.params.id))
    res.json(updated)
})

// DELETE /api/books/:id
router.delete("/:id", checkId, async (req, res) => {
    const deleted = await books.deleteBook(Number(req.params.id))
    if (!deleted) return res.status(404).json(notFoundMessage(req.params.id))
    res.status(204).end()
})

export default router