import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-gray-200 text-xs text-gray-500 py-4 text-center">
        Biblioteca Lecturas para Todos — Sistema de consulta de catálogo y préstamos
      </footer>
    </div>
  );
}
