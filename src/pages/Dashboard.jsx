import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { getBooks, addBook, updateBook, deleteBook } from "../services/api";

function Dashboard() {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Search state
  const [search, setSearch] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 10;

  // Delete confirmation
  const [deleteId, setDeleteId] = useState(null);

  // Fetch books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await getBooks();
      setBooks(res.data);
    } catch (err) {
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Add book
  const handleAddBook = async (bookData) => {
    setLoading(true);
    try {
      await addBook(bookData);
      toast.success("Book added!");
      setShowForm(false);
      fetchBooks();
    } catch {
      toast.error("Failed to add book");
    } finally {
      setLoading(false);
    }
  };

  // Update book
  const handleUpdateBook = async (bookData) => {
    setLoading(true);
    try {
      await updateBook(editingBook._id, bookData);
      toast.success("Book updated!");
      setEditingBook(null);
      setShowForm(false);
      fetchBooks();
    } catch {
      toast.error("Failed to update book");
    } finally {
      setLoading(false);
    }
  };

  // Confirm delete
  const handleDeleteBook = async () => {
    if (!deleteId) return;
    setLoading(true);
    try {
      await deleteBook(deleteId);
      toast.success("Book deleted!");
      setDeleteId(null);
      fetchBooks();
    } catch {
      toast.error("Failed to delete book");
    } finally {
      setLoading(false);
    }
  };

  // Filter books
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar onAddBook={() => setShowForm(true)} />

      {/* Search bar */}
      <div className="p-6 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-1/3"
        />
      </div>

      {/* Loader */}
      {loading ? (
        <Loader />
      ) : (
        <div className="p-6">
          <BookTable
            books={currentBooks}
            onEdit={(book) => {
              setEditingBook(book);
              setShowForm(true);
            }}
            onDelete={(id) => setDeleteId(id)}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center">
          <BookForm
            onClose={() => {
              setShowForm(false);
              setEditingBook(null);
            }}
            onSubmit={editingBook ? handleUpdateBook : handleAddBook}
            defaultValues={editingBook}
          />
        </div>
      )}

      {/* Confirm Delete Modal */}
      {deleteId && (
        <ConfirmModal
          onClose={() => setDeleteId(null)}
          onConfirm={handleDeleteBook}
        />
      )}
    </div>
  );
}

export default Dashboard;
