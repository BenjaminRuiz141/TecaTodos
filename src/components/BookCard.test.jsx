import { render, screen } from '@testing-library/react';
import BookCard from './BookCard.jsx';

describe('BookCard', () => {
  test('muestra título, autor, ISBN, copias y usuarios con copias prestadas', () => {
    const book = {
      id: 'b-01',
      title: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      isbn: '978-0-307-47472-8',
      availableCopies: 3,
      loanedCopies: 2,
      borrowers: [
        {
          loanId: 'l-01',
          userName: 'Camila Rojas',
          loanDate: '2026-12-01',
          returnDate: '2026-12-22',
        },
      ],
    };

    render(<BookCard book={book} />);

    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText(/Gabriel García Márquez/)).toBeInTheDocument();
    expect(screen.getByText(/978-0-307-47472-8/)).toBeInTheDocument();
    expect(screen.getByTestId('available-copies')).toHaveTextContent('Disponibles: 3');
    expect(screen.getByTestId('loaned-copies')).toHaveTextContent('Prestadas: 2');
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  });

  test('muestra mensaje cuando no tiene copias prestadas actualmente', () => {
    const book = {
      id: 'b-03',
      title: 'Rayuela',
      author: 'Julio Cortázar',
      isbn: '978-8-437-60457-2',
      availableCopies: 3,
      loanedCopies: 0,
      borrowers: [],
    };

    render(<BookCard book={book} />);
    expect(
      screen.getByText('Sin copias prestadas actualmente.')
    ).toBeInTheDocument();
  });
});
