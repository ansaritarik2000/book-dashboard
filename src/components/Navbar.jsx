function Navbar({ onAddBook }) {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Title */}
      <h1 className="text-xl font-bold text-gray-800 cursor-pointer">
        📚 Book Management
      </h1>

      {/* Add Book Button */}
      <button
        onClick={onAddBook}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Add Book
      </button>
    </nav>
  );
}

export default Navbar;
