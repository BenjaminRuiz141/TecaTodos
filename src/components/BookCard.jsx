export default function BookCard({ book }) {
  const {
    title,
    author,
    isbn,
    availableCopies,
    loanedCopies,
    borrowers = [],
  } = book;

  return (
    <article
      data-testid="book-card"
      className="bg-white border border-gray-200 rounded-md p-4 flex flex-col justify-between gap-4"
    >
      <div>
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-700 mt-1">Autor: {author}</p>
        <p className="text-xs text-gray-500 mt-0.5">ISBN: {isbn}</p>

        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <span
            data-testid="available-copies"
            className="px-2.5 py-1 rounded bg-green-50 text-green-800 border border-green-200"
          >
            Disponibles: <strong>{availableCopies}</strong>
          </span>
          <span
            data-testid="loaned-copies"
            className="px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200"
          >
            Prestadas: <strong>{loanedCopies}</strong>
          </span>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-3">
        <p className="text-xs font-medium text-gray-700 mb-1.5">
          Usuarios con copias prestadas actualmente:
        </p>
        {borrowers.length === 0 ? (
          <p className="text-xs text-gray-500">
            Sin copias prestadas actualmente.
          </p>
        ) : (
          <ul className="space-y-1 text-xs text-gray-700">
            {borrowers.map((borrower) => (
              <li key={borrower.loanId} className="flex flex-wrap justify-between gap-1">
                <span className="font-medium text-gray-900">{borrower.userName}</span>
                <span className="text-gray-500">
                  {borrower.loanDate} / Dev: {borrower.returnDate}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
