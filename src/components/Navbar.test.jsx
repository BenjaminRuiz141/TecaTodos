import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar.jsx';

describe('Navbar', () => {
  test('renderiza el título y los enlaces de navegación', () => {
    render(
      <MemoryRouter initialEntries={['/libros']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('Lecturas para Todos')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute(
      'href',
      '/libros'
    );
    expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute(
      'href',
      '/usuarios'
    );
  });
});
