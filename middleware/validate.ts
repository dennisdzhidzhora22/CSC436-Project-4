import type { Request, Response, NextFunction } from "express"
import { notFoundMessage } from "../utils/messages.ts"

export function checkId(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id < 1)
        return res.status(404).json(notFoundMessage(req.params.id))
    next()
}

export function validateBook(req: Request, res: Response, next: NextFunction) {
    const { name, author, pages, genre } = req.body ?? {}
    const problems: string[] = []

    if (typeof name !== "string" || !name.trim()) problems.push("Book name is required and must be text")
    if (typeof author !== "string" || !author.trim()) problems.push("Author is required and must be text")
    if (typeof pages !== "number" || !Number.isInteger(pages) || pages <= 0) problems.push("Pages must be a positive integer")
    if (typeof genre !== undefined && (!Array.isArray(genre) || !genre.every((g) => typeof g === "string"))) problems.push("Genres must be an array of text")

    if (problems.length > 0)
        return res.status(400).json({ error: "Invalid book", problems})
    next()
}