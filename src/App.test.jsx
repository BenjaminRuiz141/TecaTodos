import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from './store/store.js';
import App from './App.jsx';

describe('App routing', () => {
  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      if (url === '/api/users') {
        return Promise.resolve({
          ok: true,
          json: async () => ({ users: [] }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ data: { genres: [] } }),
      });
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('navega directamente a inicio y maneja ruta no encontrada', async () => {
    const store = createAppStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/ruta-inexistente']}>
          <App />
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByRole('heading', { name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver al inicio' })
    ).toHaveAttribute('href', '/');
  });
});
