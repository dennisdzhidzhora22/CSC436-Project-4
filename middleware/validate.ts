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

    if (typeof name !== "string" || !name.trim()) 
        problems.push("name is required and must be text")
    if (typeof author !== "string" || !author.trim()) 
        problems.push("author is required and must be text")
    if (typeof pages !== "number" || !Number.isInteger(pages) || pages <= 0) 
        problems.push("pages is required and must be a positive integer")
    if (genre !== undefined && (!Array.isArray(genre) || !genre.every((g) => typeof g === "string"))) 
        problems.push("genre must be an array of text")

    if (problems.length > 0)
        return res.status(400).json({ error: "Invalid book", problems})
    next()
}

export function validateBookPatch(req: Request, res: Response, next: NextFunction) {
    const body = req.body ?? {}
    const allowed = ["name", "author", "pages", "on_loan", "genre"]
    const problems: string[] = []

    const given = Object.keys(body).filter((k) => allowed.includes(k))
    if (given.length === 0) 
        problems.push(`Send at least one of: ${allowed.join(", ")} to change`)
    if ("name" in body && (typeof body.name !== "string" || !body.name.trim())) 
        problems.push("name must be text")
    if ("author" in body && (typeof body.author !== "string" || !body.author.trim())) 
        problems.push("author must be text")
    if ("pages" in body && (typeof body.pages !== "number" || !Number.isInteger(body.pages) || body.pages <= 0)) 
        problems.push("pages must be a positive integer")
    if ("on_loan" in body && (typeof body.on_loan !== "boolean")) 
        problems.push("on_loan must be a boolean")
    if ("genre" in body && (!Array.isArray(body.genre) || !body.genre.every((g: unknown) => typeof g === "string"))) 
        problems.push("genre must be an array of text")

    if (problems.length > 0)
        return res.status(400).json({ error: "Invalid update", problems })
    next()
}

export function validateBookFilters(req: Request, res: Response, next: NextFunction) {
    const { name, author, maxPages, on_loan, genre } = req.query
    const problems: string[] = []

    if (name !== undefined && typeof name !== "string") 
        problems.push("name must be text")
    if (author !== undefined && typeof author !== "string") 
        problems.push("author name must be text")
    if (maxPages !== undefined && (typeof maxPages !== "string" || !Number.isInteger(Number(maxPages)) || Number(maxPages) <= 0)) 
        problems.push("maxPages must be a positive integer")
    if (on_loan !== undefined && on_loan !== "true" && on_loan !== "false") 
        problems.push("on_loan must be true or false")
    if (genre !== undefined && typeof genre !== "string" && (!Array.isArray(genre) || !genre.every((g: unknown) => typeof g === "string"))) 
        problems.push("genre must be text or an array of text")
        
    if (problems.length > 0)    
        return res.status(400).json({ error: "Invalid filter", problems })
    next()
}