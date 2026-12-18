import { fetchUsersRest } from './restApi.js';

describe('restApi', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('fetchUsersRest retorna la lista de usuarios cuando la respuesta es exitosa', async () => {
    const mockUsers = [{ id: 'u-1', name: 'Ana', loans: [] }];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: mockUsers }),
    });

    const users = await fetchUsersRest();
    expect(global.fetch).toHaveBeenCalledWith('/api/users');
    expect(users).toEqual(mockUsers);
  });

  test('fetchUsersRest retorna arreglo vacío si users no viene definido', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    });

    const users = await fetchUsersRest();
    expect(users).toEqual([]);
  });

  test('fetchUsersRest lanza error cuando la respuesta HTTP falla', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(fetchUsersRest()).rejects.toThrow(
      'Error al obtener usuarios (HTTP 500)'
    );
  });
});
