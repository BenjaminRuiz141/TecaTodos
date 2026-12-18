export default function StatusMessage({ type = 'info', message }) {
  if (!message) return null;

  if (type === 'error') {
    return (
      <div
        role="alert"
        className="bg-red-50 border border-red-200 text-red-800 rounded-md px-4 py-3 text-sm"
      >
        {message}
      </div>
    );
  }

  if (type === 'loading') {
    return (
      <div
        role="status"
        className="bg-white border border-gray-200 text-gray-600 rounded-md px-4 py-3 text-sm"
      >
        {message}
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 text-gray-600 rounded-md px-4 py-3 text-sm">
      {message}
    </div>
  );
}
