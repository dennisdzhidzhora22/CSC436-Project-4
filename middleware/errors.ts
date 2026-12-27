import type { Request, Response, NextFunction } from "express"

export function notFoundHandler(req: Request, res: Response) {
    res.status(404).json({ error: `No route found for ${req.method} ${req.originalUrl}` })
}

type Error = {
    type?: string,
    status?: number,
    code?: string,
    message?: string
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    if (err.type === "entity.parse.failed")
        return res.status(400).json({ error: "Request body is not valid JSON" })

    console.error("Error: ", err.code ?? "", err.message)
    res.status(err.status ?? 500).json({ error: "Something went wrong on our side" })
}