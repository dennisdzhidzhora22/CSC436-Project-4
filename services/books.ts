import { supabase, type Book, type NewBook, type BookChanges } from '../data/supabase.ts'

export type { Book, NewBook, BookChanges }

export type BookFilters = {
    on_loan?: boolean
}

export async function listBooks(filters: BookFilters = {}): Promise<Book[]> {
    const { on_loan } = filters

    let query = supabase.from("books").select("*").order("id")
    if (on_loan !== undefined) query = query.eq("on_loan", on_loan)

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
