import { Router } from "express"
import * as books from "../services/books.ts"
import type { NewBook, BookChanges } from "../services/books.ts"

const router = Router()

router.get("/", async (req, res) => {
    const data = await books.listBooks()
    res.json(data)
})

router.get("/:id", async (req, res) => {
    const book = await books.getBook(Number(req.params.id));
    if (!book) return res.status(404).json({ error: `No book with id ${String(req.params.id)}`});
    res.json(book)
})

export default router