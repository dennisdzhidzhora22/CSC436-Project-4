import { Router } from "express"
import * as books from "../services/books.ts"
import type { NewBook, BookChanges } from "../services/books.ts"
import { checkId } from "../middleware/validate.ts"

export const notFoundMessage = (id: unknown) => ({ error: `No book with id ${String(id)}`})

const router = Router()

router.get("/", async (req, res) => {
    const data = await books.listBooks()
    res.json(data)
})

router.get("/:id", checkId, async (req, res) => {
    const book = await books.getBook(Number(req.params.id));
    if (!book) return res.status(404).json(notFoundMessage(req.params.id));
    res.json(book)
})

export default router