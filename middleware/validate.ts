import type { Request, Response, NextFunction } from "express"
import { notFoundMessage } from "../routes/books.ts"

export function checkId(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id < 1)
        return res.status(404).json(notFoundMessage(req.params.id))
    next()
}