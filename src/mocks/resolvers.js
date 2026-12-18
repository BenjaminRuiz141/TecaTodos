import { BOOKS, USERS, LOANS } from './data.js';

export const MAX_BOOKS_PER_GENRE = 10;

const bookMap = new Map(BOOKS.map((book) => [book.id, book]));
const userMap = new Map(USERS.map((user) => [user.id, user]));

/**
 * Retorna la lista de usuarios junto con los detalles de sus libros prestados.
 */
export function getUsersWithLoans() {
  return USERS.map((user) => {
    const loans = LOANS.filter((loan) => loan.userId === user.id)
      .map((loan) => {
        const book = bookMap.get(loan.bookId);
        if (!book) return null;
        return {
          id: loan.id,
          bookId: book.id,
          title: book.title,
          author: book.author,
          isbn: book.isbn,
          loanDate: loan.loanDate,
          returnDate: loan.returnDate,
          active: loan.active,
        };
      })
      .filter(Boolean);

    return {
      ...user,
      loans,
    };
  });
}

/**
 * Retorna los géneros literarios únicos presentes en la colección.
 */
export function getGenres() {
  return [...new Set(BOOKS.map((book) => book.genre))];
}

/**
 * Retorna los libros filtrados por género literario (máximo 10),
 * incluyendo conteo de copias prestadas/disponibles y usuarios prestatarios activos.
 */
export function getBooksByGenre(genre, limit = MAX_BOOKS_PER_GENRE) {
  const genres = getGenres();
  const resolvedGenre = genre || genres[0] || '';
  const parsedLimit = Number(limit);
  const effectiveLimit =
    Number.isFinite(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, MAX_BOOKS_PER_GENRE)
      : MAX_BOOKS_PER_GENRE;

  const matchingBooks = BOOKS.filter((book) => book.genre === resolvedGenre);
  const limitedBooks = matchingBooks.slice(0, effectiveLimit);

  const books = limitedBooks.map((book) => {
    const activeLoans = LOANS.filter(
      (loan) => loan.bookId === book.id && loan.active
    );
    const loanedCopies = activeLoans.length;
    const availableCopies = Math.max(0, book.totalCopies - loanedCopies);

    const borrowers = activeLoans
      .map((loan) => {
        const user = userMap.get(loan.userId);
        if (!user) return null;
        return {
          loanId: loan.id,
          userId: user.id,
          userName: user.name,
          loanDate: loan.loanDate,
          returnDate: loan.returnDate,
        };
      })
      .filter(Boolean);

    return {
      id: book.id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      genre: book.genre,
      totalCopies: book.totalCopies,
      loanedCopies,
      availableCopies,
      borrowers,
    };
  });

  return {
    genre: resolvedGenre,
    totalInGenre: matchingBooks.length,
    books,
  };
}
