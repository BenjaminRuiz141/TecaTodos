import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { createAppStore } from '../store/store.js';
import BooksPage from './BooksPage.jsx';

const makeBooks = (genre, count) =>
  Array.from({ length: count }, (_, idx) => ({
    id: `${genre}-${idx + 1}`,
    title: `${genre} Libro ${idx + 1}`,
    author: `Autor ${idx + 1}`,
    isbn: `978-0-000-0000${idx}-1`,
    genre,
    totalCopies: 3,
    loanedCopies: 1,
    availableCopies: 2,
    borrowers: [
      {
        loanId: `l-${idx}`,
        userName: 'Camila Rojas',
        loanDate: '2026-12-01',
        returnDate: '2026-12-22',
      },
    ],
  }));

describe('BooksPage', () => {
  beforeEach(() => {
    global.fetch = jest.fn((_url, options) => {
      const body = JSON.parse(options.body);
      if (body.query.includes('GetGenres')) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            data: { genres: ['Ficción', 'Historia'] },
          }),
        });
      }

      const genre = body.variables.genre;
      if (genre === 'Ficción') {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            data: {
              booksByGenre: {
                genre: 'Ficción',
                totalInGenre: 12,
                books: makeBooks('Ficción', 10),
              },
            },
          }),
        });
      }

      return Promise.resolve({
        ok: true,
        json: async () => ({
          data: {
            booksByGenre: {
              genre: 'Historia',
              totalInGenre: 2,
              books: makeBooks('Historia', 2),
            },
          },
        }),
      });
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('muestra hasta 10 libros por género y permite filtrar entre géneros', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <BooksPage />
      </Provider>
    );

    const cards = await screen.findAllByTestId('book-card');
    expect(cards).toHaveLength(10);
    expect(screen.getByTestId('books-summary')).toHaveTextContent(
      'Mostrando 10 de 12 libros en Ficción (máximo 10 por género).'
    );

    await user.click(screen.getByRole('button', { name: 'Historia' }));

    const historiaCards = await screen.findAllByTestId('book-card');
    expect(historiaCards).toHaveLength(2);
    expect(screen.getByText('Historia Libro 1')).toBeInTheDocument();
  });

  test('muestra mensaje de error si falla la consulta de libros', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    const store = createAppStore();
    render(
      <Provider store={store}>
        <BooksPage />
      </Provider>
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error en consulta GraphQL (HTTP 500)'
    );
  });
});
