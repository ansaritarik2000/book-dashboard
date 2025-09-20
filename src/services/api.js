import axios from "axios";

// Crudcrud API endpoint
const API_URL = "https://crudcrud.com/api/fdd3fd19d5d047ca93093338f1fa0592/books";

// ✅ Get all books
export const getBooks = () => axios.get(API_URL);

// ✅ Add a new book
export const addBook = (book) => axios.post(API_URL, book);

// ✅ Update book
export const updateBook = (id, book) => axios.put(`${API_URL}/${id}`, book);

// ✅ Delete book
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);
