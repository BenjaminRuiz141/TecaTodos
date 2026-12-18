import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store/slices/usersSlice.js';
import UserLoanCard from '../components/UserLoanCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { items: users, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [dispatch, status]);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-md p-5">
        <h1 className="text-xl font-semibold text-gray-900">
          Usuarios y Libros Prestados
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Listado de usuarios con los libros solicitados en préstamo, incluyendo
          título, autor, ISBN, fecha de préstamo y fecha de devolución.
        </p>
      </div>

      {status === 'loading' && (
        <StatusMessage type="loading" message="Cargando usuarios y préstamos..." />
      )}

      {status === 'failed' && <StatusMessage type="error" message={error} />}

      {status === 'succeeded' && (
        <>
          {users.length === 0 ? (
            <StatusMessage message="No hay usuarios registrados." />
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <UserLoanCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
