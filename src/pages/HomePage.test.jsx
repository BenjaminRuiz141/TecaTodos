import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../store/store.js';
import HomePage from './HomePage.jsx';

describe('HomePage', () => {
  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      if (url === '/api/users') {
        return Promise.resolve({
          ok: true,
          json: async () => ({ users: [{ id: 'u-1', name: 'Camila', loans: [] }] }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ data: { genres: ['Ficción', 'Historia'] } }),
      });
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('permite acceso directo sin login y muestra enlaces a libros y usuarios', async () => {
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByRole('heading', { name: 'Biblioteca Lecturas para Todos' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Ver libros por género' })
    ).toHaveAttribute('href', '/libros');
    expect(
      screen.getByRole('link', { name: 'Ver usuarios y préstamos' })
    ).toHaveAttribute('href', '/usuarios');

    expect(await screen.findByText('Géneros disponibles: 2')).toBeInTheDocument();
    expect(await screen.findByText('Usuarios registrados: 1')).toBeInTheDocument();
  });
});
