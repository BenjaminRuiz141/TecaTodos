import {
  graphqlRequest,
  fetchGenresGraphQL,
  fetchBooksByGenreGraphQL,
} from './graphqlApi.js';

describe('graphqlApi', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('fetchGenresGraphQL consulta GetGenres y retorna géneros', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { genres: ['Ficción', 'Historia'] } }),
    });

    const genres = await fetchGenresGraphQL();
    expect(global.fetch).toHaveBeenCalledWith(
      '/graphql',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
    );
    expect(genres).toEqual(['Ficción', 'Historia']);
  });

  test('fetchBooksByGenreGraphQL envía variables genre y limit', async () => {
    const payload = { genre: 'Ficción', totalInGenre: 12, books: [] };
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { booksByGenre: payload } }),
    });

    const result = await fetchBooksByGenreGraphQL('Ficción', 10);
    expect(result).toEqual(payload);
    const body = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(body.variables).toEqual({ genre: 'Ficción', limit: 10 });
  });

  test('graphqlRequest lanza error ante respuesta HTTP no exitosa', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 502,
    });

    await expect(graphqlRequest('query { genres }')).rejects.toThrow(
      'Error en consulta GraphQL (HTTP 502)'
    );
  });

  test('graphqlRequest lanza error si json contiene errors', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ errors: [{ message: 'Fallo en esquema' }] }),
    });

    await expect(graphqlRequest('query { genres }')).rejects.toThrow(
      'Fallo en esquema'
    );
  });
});
