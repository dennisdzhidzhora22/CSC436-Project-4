import { createClient } from "@supabase/supabase-js"
import type { Database, Tables, TablesInsert, TablesUpdate } from "./database.types.ts"
import { config } from "../config/env.ts"

export const supabase = createClient<Database>(config.supabaseUrl, config.supabaseSecretKey)

export type Book = Tables<"books">
export type NewBook = TablesInsert<"books">
export type BookChanges = TablesUpdate<"books">
