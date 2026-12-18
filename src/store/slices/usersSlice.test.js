import usersReducer, { fetchUsers } from './usersSlice.js';
import { createAppStore } from '../store.js';

describe('usersSlice', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('maneja estado inicial y acciones pending/fulfilled/rejected', () => {
    const initial = usersReducer(undefined, { type: 'unknown' });
    expect(initial).toEqual({ items: [], status: 'idle', error: null });

    const pending = usersReducer(initial, fetchUsers.pending('req-1'));
    expect(pending.status).toBe('loading');

    const fulfilled = usersReducer(
      pending,
      fetchUsers.fulfilled([{ id: 'u-1', name: 'Camila', loans: [] }], 'req-1')
    );
    expect(fulfilled.status).toBe('succeeded');
    expect(fulfilled.items).toHaveLength(1);

    const rejected = usersReducer(
      pending,
      fetchUsers.rejected(new Error('Error de red'), 'req-1')
    );
    expect(rejected.status).toBe('failed');
    expect(rejected.error).toBe('Error de red');
  });

  test('thunk fetchUsers carga usuarios en el store', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        users: [{ id: 'u-1', name: 'Camila Rojas', loans: [] }],
      }),
    });

    const store = createAppStore();
    await store.dispatch(fetchUsers());

    const state = store.getState().users;
    expect(state.status).toBe('succeeded');
    expect(state.items[0].name).toBe('Camila Rojas');
  });
});
