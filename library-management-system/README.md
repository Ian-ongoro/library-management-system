# Library Management System

A library management system API using NestJS, Prisma, and PostgreSQL.

## Database setup

1. From the `api` directory, install the project's dependencies.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` in `.env` to your local PostgreSQL connection.
4. Generate the Prisma client and apply the schema:

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. Seed the database:

   ```bash
   npx prisma db seed
   ```

The seed creates four genres and fifteen books. It uses `upsert`, so running it again will not create duplicate genres or books.

## Schema Decisions

The `Book` model references `Genre` through the `genreId` foreign key instead of embedding genre details in every book record. This is a normalized relational design: a genre is stored once and can be associated with many books. It avoids repeating genre names, reduces update anomalies (for example, renaming a genre in one place), and preserves referential integrity through Prisma's `@relation` and the database foreign key. A book has one genre, while a genre can have many books.

The `User` model uses the `Role` enum (`PATRON` or `LIBRARIAN`) so user roles are constrained to valid values. Passwords should be stored as secure password hashes, never as plain text.
