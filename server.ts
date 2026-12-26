import app from "./app.ts"
import { config } from "./config/env.ts"

app.listen(config.port, () => {
    console.log(`API server running on port ${config.port}`)
})