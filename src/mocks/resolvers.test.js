import {
  MAX_BOOKS_PER_GENRE,
  getUsersWithLoans,
  getGenres,
  getBooksByGenre,
} from './resolvers.js';
import { BOOKS, LOANS, USERS } from './data.js';

describe('Mock resolvers', () => {
  test('getUsersWithLoans retorna todos los usuarios con detalles completos de préstamos', () => {
    const users = getUsersWithLoans();
    expect(users).toHaveLength(USERS.length);

    const camila = users.find((u) => u.id === 'u-01');
    expect(camila).toBeDefined();
    expect(camila.name).toBe('Camila Rojas');
    expect(camila.loans.length).toBeGreaterThan(0);

    const firstLoan = camila.loans[0];
    expect(firstLoan).toEqual(
      expect.objectContaining({
        title: expect.any(String),
        author: expect.any(String),
        isbn: expect.any(String),
        loanDate: expect.any(String),
        returnDate: expect.any(String),
      })
    );
  });

  test('getGenres retorna géneros literarios únicos', () => {
    const genres = getGenres();
    expect(genres).toEqual([
      'Ficción',
      'Ciencia Ficción',
      'Historia',
      'Misterio',
      'Tecnología',
    ]);
  });

  test('getBooksByGenre limita a máximo 10 libros por género aunque existan más', () => {
    const totalFiccion = BOOKS.filter((b) => b.genre === 'Ficción').length;
    expect(totalFiccion).toBeGreaterThan(MAX_BOOKS_PER_GENRE);

    const result = getBooksByGenre('Ficción');
    expect(result.genre).toBe('Ficción');
    expect(result.totalInGenre).toBe(totalFiccion);
    expect(result.books).toHaveLength(MAX_BOOKS_PER_GENRE);

    const overLimitResult = getBooksByGenre('Ficción', 50);
    expect(overLimitResult.books).toHaveLength(MAX_BOOKS_PER_GENRE);

    const customLimitResult = getBooksByGenre('Ficción', 3);
    expect(customLimitResult.books).toHaveLength(3);
  });

  test('getBooksByGenre calcula copias prestadas/disponibles y usuarios consistentes con LOANS', () => {
    const result = getBooksByGenre('Ficción');
    const cienAnos = result.books.find((b) => b.id === 'b-01');

    const activeLoansForBook = LOANS.filter(
      (l) => l.bookId === 'b-01' && l.active
    );

    expect(cienAnos.loanedCopies).toBe(activeLoansForBook.length);
    expect(cienAnos.availableCopies).toBe(
      cienAnos.totalCopies - activeLoansForBook.length
    );
    expect(cienAnos.borrowers).toHaveLength(activeLoansForBook.length);
    expect(cienAnos.borrowers.map((b) => b.userName)).toEqual([
      'Camila Rojas',
      'Matías Fernández',
    ]);
  });

  test('getBooksByGenre usa el primer género por defecto y maneja género sin libros', () => {
    const defaultResult = getBooksByGenre();
    expect(defaultResult.genre).toBe('Ficción');
    expect(defaultResult.books.length).toBeLessThanOrEqual(MAX_BOOKS_PER_GENRE);

    const emptyResult = getBooksByGenre('Poesía');
    expect(emptyResult.totalInGenre).toBe(0);
    expect(emptyResult.books).toEqual([]);
  });
});
