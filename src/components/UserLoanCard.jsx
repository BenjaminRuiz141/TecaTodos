export default function UserLoanCard({ user }) {
  const { name, email, loans = [] } = user;

  return (
    <section
      data-testid="user-card"
      className="bg-white border border-gray-200 rounded-md p-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-gray-100">
        <div>
          <h2 className="text-base font-semibold text-gray-900">{name}</h2>
          <p className="text-xs text-gray-500">{email}</p>
        </div>
        <span className="text-xs text-gray-600">
          Total de préstamos: <strong>{loans.length}</strong>
        </span>
      </div>

      {loans.length === 0 ? (
        <p className="text-sm text-gray-500 mt-3">
          No registra libros prestados.
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-xs text-gray-600">
                <th className="py-2 pr-4 font-medium">Título</th>
                <th className="py-2 pr-4 font-medium">Autor</th>
                <th className="py-2 pr-4 font-medium">ISBN</th>
                <th className="py-2 pr-4 font-medium">Fecha préstamo</th>
                <th className="py-2 pr-4 font-medium">Fecha devolución</th>
                <th className="py-2 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loans.map((loan) => (
                <tr key={loan.id} className="text-gray-800">
                  <td className="py-2 pr-4 font-medium text-gray-900">{loan.title}</td>
                  <td className="py-2 pr-4">{loan.author}</td>
                  <td className="py-2 pr-4 text-xs text-gray-600 whitespace-nowrap">
                    {loan.isbn}
                  </td>
                  <td className="py-2 pr-4 whitespace-nowrap">{loan.loanDate}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{loan.returnDate}</td>
                  <td className="py-2 whitespace-nowrap">
                    {loan.active ? (
                      <span className="inline-block px-2 py-0.5 text-xs rounded text-amber-800 bg-amber-50 border border-amber-200">
                        Activo
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 text-xs rounded text-gray-600 bg-gray-100 border border-gray-200">
                        Devuelto
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
