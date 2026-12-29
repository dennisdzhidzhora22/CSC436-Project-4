# Project Name: Library API

## Description:
This is an API allowing a user to add, remove, view, edit, and track the info of books.

## How to run:
With Node version 22.18 or newer, run `npm install`, run `setup.sql` in Supabase, copy `.env.example` to `.env` and fill it in, then run `npm run dev`.
Typechecking can be done with `npm run typecheck`.

## Live URL:
[https://csc-436-project-4.vercel.app](https://csc-436-project-4.vercel.app)

## Endpoints:
| Method | Path | Description | Body | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/books` | Get list of all books, with optional filters | None | 200 | 400 |
| GET | `/api/books/:id` | Get the book with the given id | None | 200 | 404 |
| POST | `/api/books` | Add a book to the database | `name`, `author`, `pages`, `genre` (optional) | 201 | 400 |
| PATCH | `/api/books/:id` | Edit the info of the book with the given id | At least one of: `name`, `author`, `pages`, `on_loan`, `genre` | 200 | 400, 404 |
| DELETE | `/api/books/:id` | Delete the book with the given id | None | 204 (no body) | 404 |

### Filters for GET /api/books
| Filter | Meaning | Example |
| --- | --- | --- |
| `name` | Name contains this text (any case) | `?name=dun` |
| `author` | Author contains this text (any case) | `?author=herbert` |
| `maxPages` | At most this many pages | `?maxPages=200` |
| `on_loan` | `true` or `false` | `?on_loan=false` |
| `genre` | Has this exact genre; repeat to require several | `?genre=quest&genre=fantasy` |

Filters can be combined with `&`.

## Example responses:
### GET /api/books/
Example: `GET /api/books/`

```json
[
    {
        "id": 1,
        "name": "The Alchemist",
        "author": "Paulo Coelho",
        "pages": 208,
        "on_loan": false,
        "genre": [
            "quest",
            "adventure",
            "fantasy"
        ],
        "created_at": "2026-12-26T03:38:03.841315+00:00"
    },
    {
        "id": 2,
        "name": "Fahrenheit 451",
        "author": "Ray Bradbury",
        "pages": 156,
        "on_loan": false,
        "genre": [
            "dystopian"
        ],
        "created_at": "2026-12-26T03:38:03.841315+00:00"
    },
    {
        "id": 3,
        "name": "Dune",
        "author": "Frank Herbert",
        "pages": 101,
        "on_loan": true,
        "genre": [
            "science fiction",
            "philosophical action"
        ],
        "created_at": "2026-12-27T21:36:03.644197+00:00"
    }
]
```

### GET /api/books/ with a filter
Example: `GET /api/books/?maxPages=125`

```json
[
    {
        "id": 3,
        "name": "Dune",
        "author": "Frank Herbert",
        "pages": 101,
        "on_loan": true,
        "genre": [
            "science fiction",
            "philosophical action"
        ],
        "created_at": "2026-12-27T21:36:03.644197+00:00"
    }
]
```

### GET /api/books/:id
Example: `GET /api/books/1`

```json
{
    "id": 1,
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "pages": 208,
    "on_loan": false,
    "genre": [
        "quest",
        "adventure",
        "fantasy"
    ],
    "created_at": "2026-12-26T03:38:03.841315+00:00"
}
```

### POST /api/books/
Example: `POST /api/books`

Body:
```json
{
    "name": "Test book",
    "author": "Test author",
    "pages": 123,
    "genre": ["test1", "test2"]
}
```

Response:
```json
{
    "id": 5,
    "name": "Test book",
    "author": "Test author",
    "pages": 123,
    "on_loan": false,
    "genre": [
        "test1",
        "test2"
    ],
    "created_at": "2026-12-28T23:20:59.106031+00:00"
}
```

### PATCH /api/books/:id
Example: `PATCH /api/books/5`

Body:
```json
{
    "on_loan": true
}
```

Response:
```json
{
    "id": 5,
    "name": "Test book",
    "author": "Test author",
    "pages": 123,
    "on_loan": true,
    "genre": [
        "test1",
        "test2"
    ],
    "created_at": "2026-12-28T23:20:59.106031+00:00"
}
```

### DELETE /api/books/:id
Example: `DELETE /api/books/5`

Status: 204