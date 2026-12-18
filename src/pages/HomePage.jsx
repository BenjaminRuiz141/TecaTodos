import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGenres } from '../store/slices/booksSlice.js';
import { fetchUsers } from '../store/slices/usersSlice.js';

export default function HomePage() {
  const dispatch = useDispatch();
  const { genres, genresStatus } = useSelector((state) => state.books);
  const { items: users, status: usersStatus } = useSelector((state) => state.users);

  useEffect(() => {
    if (genresStatus === 'idle') {
      dispatch(fetchGenres());
    }
    if (usersStatus === 'idle') {
      dispatch(fetchUsers());
    }
  }, [dispatch, genresStatus, usersStatus]);

  return (
    <div className="space-y-6">
      <section className="bg-white border border-gray-200 rounded-md p-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Biblioteca Lecturas para Todos
        </h1>
        <p className="text-sm text-gray-600 mt-2 max-w-2xl">
          Sistema de consulta de catálogo y préstamos. Selecciona una sección para
          visualizar los libros disponibles por género literario o el detalle de
          usuarios con libros prestados.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white border border-gray-200 rounded-md p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Catálogo por Género
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Consulta libros filtrados por género literario (máximo 10 por género),
              copias disponibles, prestadas y usuarios asociados.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Géneros disponibles: {genres.length}
            </p>
          </div>
          <div>
            <Link
              to="/libros"
              className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
            >
              Ver libros por género
            </Link>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-md p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Usuarios y Préstamos
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Visualiza los usuarios registrados junto con el detalle de cada libro
              solicitado en préstamo y sus fechas de préstamo y devolución.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Usuarios registrados: {users.length}
            </p>
          </div>
          <div>
            <Link
              to="/usuarios"
              className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
            >
              Ver usuarios y préstamos
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
