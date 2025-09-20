import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Validation schema with Zod
const bookSchema = z.object({
  title: z.string().min(2, "Title is required"),
  author: z.string().min(2, "Author is required"),
  genre: z.string().min(2, "Genre is required"),
  year: z
    .string()
    .refine(
      (val) =>
        !isNaN(val) &&
        Number(val) >= 1000 &&
        Number(val) <= new Date().getFullYear(),
      {
        message: "Enter a valid year",
      }
    )
    .transform((val) => Number(val)), // ✅ convert string → number
  status: z.enum(["Available", "Issued"]),
});

function BookForm({ onClose, onSubmit, defaultValues }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookSchema),
    defaultValues: defaultValues
      ? { ...defaultValues, year: String(defaultValues.year) } // ✅ Fix: number → string for form
      : {
          title: "",
          author: "",
          genre: "",
          year: "",
          status: "Available",
        },
  });


  const submitHandler = (data) => {
    // Year input comes as string -> convert to number
    data.year = Number(data.year);
    onSubmit(data);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
      <h3 className="text-lg font-bold mb-4">
        {defaultValues ? "Edit Book" : "Add Book"}
      </h3>

      <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            {...register("title")}
            className="w-full border px-3 py-2 rounded-lg mt-1"
            placeholder="Book Title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-medium">Author</label>
          <input
            type="text"
            {...register("author")}
            className="w-full border px-3 py-2 rounded-lg mt-1"
            placeholder="Author Name"
          />
          {errors.author && (
            <p className="text-red-500 text-sm">{errors.author.message}</p>
          )}
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-medium">Genre</label>
          <input
            type="text"
            {...register("genre")}
            className="w-full border px-3 py-2 rounded-lg mt-1"
            placeholder="Genre"
          />
          {errors.genre && (
            <p className="text-red-500 text-sm">{errors.genre.message}</p>
          )}
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium">Published Year</label>
          <input
            type="number"
            {...register("year")}
            className="w-full border px-3 py-2 rounded-lg mt-1"
            placeholder="e.g. 2020"
          />
          {errors.year && (
            <p className="text-red-500 text-sm">{errors.year.message}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            {...register("status")}
            className="w-full border px-3 py-2 rounded-lg mt-1"
          >
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm">{errors.status.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookForm;
