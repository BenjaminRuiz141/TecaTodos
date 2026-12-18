import { render, screen } from '@testing-library/react';
import UserLoanCard from './UserLoanCard.jsx';

describe('UserLoanCard', () => {
  test('muestra el usuario y la tabla con sus libros prestados y fechas', () => {
    const user = {
      id: 'u-01',
      name: 'Camila Rojas',
      email: 'camila.rojas@lecturas.cl',
      loans: [
        {
          id: 'l-01',
          title: 'Cien años de soledad',
          author: 'Gabriel García Márquez',
          isbn: '978-0-307-47472-8',
          loanDate: '2026-12-01',
          returnDate: '2026-12-22',
          active: true,
        },
        {
          id: 'l-02',
          title: 'Código limpio',
          author: 'Robert C. Martin',
          isbn: '978-8-441-53210-6',
          loanDate: '2026-11-10',
          returnDate: '2026-11-24',
          active: false,
        },
      ],
    };

    render(<UserLoanCard user={user} />);

    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('camila.rojas@lecturas.cl')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument();
    expect(screen.getByText('978-0-307-47472-8')).toBeInTheDocument();
    expect(screen.getByText('2026-12-01')).toBeInTheDocument();
    expect(screen.getByText('2026-12-22')).toBeInTheDocument();
    expect(screen.getByText('Activo')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });

  test('muestra mensaje cuando el usuario no registra libros prestados', () => {
    const user = {
      id: 'u-06',
      name: 'Nicolás Paredes',
      email: 'nicolas.paredes@lecturas.cl',
      loans: [],
    };

    render(<UserLoanCard user={user} />);
    expect(screen.getByText('No registra libros prestados.')).toBeInTheDocument();
  });
});
