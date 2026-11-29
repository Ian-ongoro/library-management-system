import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const genreNames = ["Fiction", "Science", "History", "Fantasy"];
  const genres = new Map<string, number>();

  for (const name of genreNames) {
    const genre = await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    genres.set(name, genre.id);
  }

  const books = [
    { title: "The Silent Library", author: "M. A. Njeri", isbn: "9780000000001", publishedYear: 2020, genre: "Fiction" },
    { title: "A River Beyond", author: "Daniel Otieno", isbn: "9780000000002", publishedYear: 2018, genre: "Fiction" },
    { title: "The Last Letter", author: "Grace Wambui", isbn: "9780000000003", publishedYear: 2022, genre: "Fiction" },
    { title: "City of Rain", author: "Peter Mwangi", isbn: "9780000000004", publishedYear: 2017, genre: "Fiction" },

    { title: "The Curious Universe", author: "L. K. Adams", isbn: "9780000000005", publishedYear: 2019, genre: "Science" },
    { title: "Introduction to Biology", author: "Sarah Kimani", isbn: "9780000000006", publishedYear: 2021, genre: "Science" },
    { title: "The Human Brain", author: "James Kariuki", isbn: "9780000000007", publishedYear: 2016, genre: "Science" },
    { title: "A Guide to Space", author: "Amina Hassan", isbn: "9780000000008", publishedYear: 2023, genre: "Science" },

    { title: "Kenya: A Brief History", author: "E. M. Kilonzo", isbn: "9780000000009", publishedYear: 2015, genre: "History" },
    { title: "Ancient Civilizations", author: "Robert Maina", isbn: "9780000000010", publishedYear: 2014, genre: "History" },
    { title: "The Great Explorers", author: "Mary Atieno", isbn: "9780000000011", publishedYear: 2012, genre: "History" },
    { title: "World History in Context", author: "David Kamau", isbn: "9780000000012", publishedYear: 2020, genre: "History" },

    { title: "The Dragon's Promise", author: "N. W. Clarke", isbn: "9780000000013", publishedYear: 2021, genre: "Fantasy" },
    { title: "Kingdom of Stars", author: "Faith Mutua", isbn: "9780000000014", publishedYear: 2019, genre: "Fantasy" },
    { title: "The Hidden Forest", author: "Brian Ochieng", isbn: "9780000000015", publishedYear: 2022, genre: "Fantasy" },
  ];

  for (const book of books) {
    const genreId = genres.get(book.genre);
    if (!genreId) {
      throw new Error(`Genre not found for book: ${book.title}`);
    }

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        genreId,
      },
      create: {
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        genreId,
      },
    });
  }

  console.log(`Seeded ${genreNames.length} genres and ${books.length} books.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
