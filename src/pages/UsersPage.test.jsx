import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createAppStore } from '../store/store.js';
import UsersPage from './UsersPage.jsx';

describe('UsersPage', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('muestra los usuarios y sus libros prestados obtenidos por REST', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        users: [
          {
            id: 'u-01',
            name: 'Camila Rojas',
            email: 'camila@lecturas.cl',
            loans: [
              {
                id: 'l-01',
                title: 'Dune',
                author: 'Frank Herbert',
                isbn: '978-0-441-17271-9',
                loanDate: '2026-12-05',
                returnDate: '2026-12-26',
              },
            ],
          },
        ],
      }),
    });

    const store = createAppStore();
    render(
      <Provider store={store}>
        <UsersPage />
      </Provider>
    );

    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Dune')).toBeInTheDocument();
    expect(screen.getByText('Frank Herbert')).toBeInTheDocument();
  });

  test('muestra alerta de error si falla la carga REST', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 503,
    });

    const store = createAppStore();
    render(
      <Provider store={store}>
        <UsersPage />
      </Provider>
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error al obtener usuarios (HTTP 503)'
    );
  });
});
