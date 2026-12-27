import express from "express"
import { config } from "./config/env.ts"
import { logger } from "./middleware/logger.ts"
import { notFoundHandler, errorHandler } from "./middleware/errors.ts"
import booksRouter from "./routes/books.ts"

const app = express()

app.use(logger)
app.use(express.json())

app.get("/", (req, res) => {
    res.json({ name: "Books API", endpoints: ["/api/books", "/api/books/:id"] })
})

app.use("/api/books", booksRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
