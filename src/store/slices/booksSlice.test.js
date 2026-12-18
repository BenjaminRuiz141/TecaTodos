import booksReducer, {
  fetchGenres,
  fetchBooksByGenre,
  setSelectedGenre,
} from './booksSlice.js';
import { createAppStore } from '../store.js';

describe('booksSlice', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('setSelectedGenre actualiza el género seleccionado', () => {
    const initial = booksReducer(undefined, { type: 'unknown' });
    const next = booksReducer(initial, setSelectedGenre('Historia'));
    expect(next.selectedGenre).toBe('Historia');
  });

  test('maneja ciclos pending/fulfilled/rejected de fetchGenres y fetchBooksByGenre', () => {
    const initial = booksReducer(undefined, { type: 'unknown' });

    const gPending = booksReducer(initial, fetchGenres.pending('g1'));
    expect(gPending.genresStatus).toBe('loading');

    const gFulfilled = booksReducer(
      gPending,
      fetchGenres.fulfilled(['Ficción', 'Historia'], 'g1')
    );
    expect(gFulfilled.genresStatus).toBe('succeeded');
    expect(gFulfilled.selectedGenre).toBe('Ficción');

    const gRejected = booksReducer(
      gPending,
      fetchGenres.rejected(new Error('Sin géneros'), 'g1')
    );
    expect(gRejected.genresStatus).toBe('failed');
    expect(gRejected.error).toBe('Sin géneros');

    const bPending = booksReducer(gFulfilled, fetchBooksByGenre.pending('b1'));
    expect(bPending.booksStatus).toBe('loading');

    const bFulfilled = booksReducer(
      bPending,
      fetchBooksByGenre.fulfilled(
        { books: [{ id: 'b-1', title: 'Rayuela' }], totalInGenre: 12 },
        'b1'
      )
    );
    expect(bFulfilled.booksStatus).toBe('succeeded');
    expect(bFulfilled.books).toHaveLength(1);
    expect(bFulfilled.totalInGenre).toBe(12);

    const bRejected = booksReducer(
      bPending,
      fetchBooksByGenre.rejected(new Error('Error libros'), 'b1')
    );
    expect(bRejected.booksStatus).toBe('failed');
    expect(bRejected.error).toBe('Error libros');
  });

  test('thunks fetchGenres y fetchBooksByGenre actualizan el store', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { genres: ['Ficción', 'Misterio'] } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: {
            booksByGenre: {
              genre: 'Ficción',
              totalInGenre: 12,
              books: [{ id: 'b-1', title: 'Cien años de soledad' }],
            },
          },
        }),
      });

    const store = createAppStore();
    await store.dispatch(fetchGenres());
    await store.dispatch(fetchBooksByGenre({ genre: 'Ficción', limit: 10 }));

    const state = store.getState().books;
    expect(state.genres).toEqual(['Ficción', 'Misterio']);
    expect(state.selectedGenre).toBe('Ficción');
    expect(state.books).toHaveLength(1);
    expect(state.totalInGenre).toBe(12);
  });
});
