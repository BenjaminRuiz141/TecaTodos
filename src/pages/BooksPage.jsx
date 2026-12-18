import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchGenres,
  fetchBooksByGenre,
  setSelectedGenre,
} from '../store/slices/booksSlice.js';
import BookCard from '../components/BookCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';

export default function BooksPage() {
  const dispatch = useDispatch();
  const {
    genres,
    selectedGenre,
    books,
    totalInGenre,
    genresStatus,
    booksStatus,
    error,
  } = useSelector((state) => state.books);

  useEffect(() => {
    if (genresStatus === 'idle') {
      dispatch(fetchGenres());
    }
  }, [dispatch, genresStatus]);

  useEffect(() => {
    if (selectedGenre) {
      dispatch(fetchBooksByGenre({ genre: selectedGenre, limit: 10 }));
    }
  }, [dispatch, selectedGenre]);

  const handleGenreSelect = (genre) => {
    if (genre !== selectedGenre) {
      dispatch(setSelectedGenre(genre));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-md p-5">
        <h1 className="text-xl font-semibold text-gray-900">
          Catálogo de Libros por Género
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Filtra por género literario para ver disponibilidad y préstamos activos
          (se muestran hasta 10 libros por género).
        </p>

        {genresStatus === 'loading' && (
          <div className="mt-4">
            <StatusMessage type="loading" message="Cargando géneros literarios..." />
          </div>
        )}

        {genres.length > 0 && (
          <div
            role="group"
            aria-label="Filtrar por género literario"
            className="mt-4 flex flex-wrap gap-2"
          >
            {genres.map((genre) => {
              const isSelected = genre === selectedGenre;
              return (
                <button
                  key={genre}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleGenreSelect(genre)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium border ${
                    isSelected
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {error && <StatusMessage type="error" message={error} />}

      {booksStatus === 'loading' && (
        <StatusMessage type="loading" message="Cargando libros del género..." />
      )}

      {booksStatus === 'succeeded' && (
        <div className="space-y-4">
          <p data-testid="books-summary" className="text-sm text-gray-600">
            Mostrando <strong>{books.length}</strong> de{' '}
            <strong>{totalInGenre}</strong> libros en{' '}
            <strong>{selectedGenre}</strong>
            {totalInGenre > books.length ? ' (máximo 10 por género)' : ''}.
          </p>

          {books.length === 0 ? (
            <StatusMessage message="No hay libros registrados para este género." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
