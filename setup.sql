create table public.books (
  id          bigint generated always as identity primary key,  -- the database picks the id
  name        text not null,                                     -- text, required
  author      text not null,                                     -- text, required
  pages       integer not null check (pages > 0),              -- whole number, required, above 0
  on_loan     boolean not null default false,
  genre       text[] not null default '{}',                      -- a list of text, empty if you send none
  created_at  timestamptz not null default now()                 -- filled in automatically
);

alter table public.books enable row level security;

revoke all on public.books from anon, authenticated;
grant select, insert, update, delete on public.books to service_role;

insert into public.books (name, author, pages, genre) values
  ('The Alchemist', 'Paulo Coelho', 208, array['quest', 'adventure', 'fantasy']),
  ('Fahrenheit 451', 'Ray Bradbury', 156, array['dystopian']);

select * from public.books order by id;
