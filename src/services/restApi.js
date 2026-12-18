/**
 * Obtiene el listado de usuarios con sus préstamos desde el endpoint REST mock.
 */
export async function fetchUsersRest() {
  const response = await fetch('/api/users');
  if (!response.ok) {
    throw new Error(`Error al obtener usuarios (HTTP ${response.status})`);
  }

  const data = await response.json();
  return data.users || [];
}
