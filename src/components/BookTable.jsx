function BookTable({ books, onEdit, onDelete }) {
  if (!books.length) {
    return <p className="text-gray-500">No books found.</p>;
  }

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg mt-6">
      <table className="min-w-full text-sm text-left text-gray-600">
        <thead className="bg-gray-200 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-6 py-3">Title</th>
            <th className="px-6 py-3">Author</th>
            <th className="px-6 py-3">Genre</th>
            <th className="px-6 py-3">Year</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id} className="border-b hover:bg-gray-50 transition">
              <td className="px-6 py-4">{book.title}</td>
              <td className="px-6 py-4">{book.author}</td>
              <td className="px-6 py-4">{book.genre}</td>
              <td className="px-6 py-4">{book.year}</td>
              <td className="px-6 py-4">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    book.status === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {book.status}
                </span>
              </td>
              <td className="px-6 py-4 flex justify-center gap-3">
                <button
                  onClick={() => onEdit(book)}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(book._id)}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookTable;
