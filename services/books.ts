import { supabase, type Book, type NewBook, type BookChanges } from '../data/supabase.ts'

export type { Book, NewBook, BookChanges }

export type BookFilters = {
    name?: string,
    author?: string,
    maxPages?: number,
    on_loan?: boolean,
    genre?: string[]
}

export async function listBooks(filters: BookFilters = {}): Promise<Book[]> {
    const { name, author, maxPages, on_loan, genre } = filters

    let query = supabase.from("books").select("*").order("id")
    if (name !== undefined) query = query.ilike("name", `%${name}%`)
    if (author !== undefined) query = query.ilike("author", `%${author}%`)
    if (maxPages !== undefined) query = query.lte("pages", maxPages)
    if (on_loan !== undefined) query = query.eq("on_loan", on_loan)
    if (genre !== undefined) query = query.contains("genre", genre)

    const { data, error } = await query
    if (error) throw error
    return data
}

export async function getBook(id: number): Promise<Book | null> {
    const { data, error } = await supabase.from("books").select("*").eq("id", id).maybeSingle()
    if (error) throw error
    return data
}

export async function createBook(book: NewBook): Promise<Book> {
    const { data, error } = await supabase.from("books").insert(book).select().single()
    if (error) throw error
    return data
}

export async function updateBook(id: number, changes: BookChanges): Promise<Book | null> {
    const { data, error } = await supabase.from("books").update(changes).eq("id", id).select().maybeSingle()
    if (error) throw error
    return data
}

export async function deleteBook(id: number): Promise<boolean> {
    const { data, error } = await supabase.from("books").delete().eq("id", id).select()
    if (error) throw error
    return data.length > 0
}
