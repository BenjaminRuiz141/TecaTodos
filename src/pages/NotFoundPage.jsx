import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="bg-white border border-gray-200 rounded-md p-6 text-center space-y-3">
      <h1 className="text-xl font-semibold text-gray-900">
        Página no encontrada
      </h1>
      <p className="text-sm text-gray-600">
        La ruta solicitada no existe en el sistema.
      </p>
      <div>
        <Link
          to="/"
          className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
