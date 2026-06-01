import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, ShieldAlert } from 'lucide-react';
import { API_URL } from '../../config';

function UpdateBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching book:", err);
        setLoading(false);
      });
  }, [id]);

  // Handle message fade out
  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => setMsg(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg(null);
    setUpdating(true);
    try {
      const res = await fetch(`${API_URL}/books/updateBook/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update book");
      
      setMsg("✅ Book updated successfully!");
      setTimeout(() => navigate("/admin"), 1000);
    } catch (error) {
      console.error("Error updating book:", error);
      setMsg("❌ " + error.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to permanently delete this title from the catalog? This action cannot be undone.")) return;
    try {
      const res = await fetch(`${API_URL}/books/deleteBook/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete book");
      
      alert(data.message);
      navigate("/admin");
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("Error: " + error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <ShieldAlert size={40} className="text-rose-500 mx-auto mb-4" />
        <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">Book not found.</h4>
        <Link to="/admin" className="text-indigo-650 hover:text-indigo-500 font-semibold flex items-center justify-center gap-2">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6">
      {/* Header Link */}
      <button
        onClick={() => navigate("/admin")}
        className="mb-8 p-0 flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-indigo-500 dark:text-gray-400 dark:hover:text-indigo-400 bg-transparent border-none shadow-none hover:shadow-none hover:transform-none w-auto"
      >
        <ArrowLeft size={14} /> Back to Catalog
      </button>

      <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-6 sm:p-8 rounded-3xl shadow-lg shadow-indigo-500/5 dark:shadow-black/20">
        <div className="mb-8">
          <h3 className="m-0 text-lg font-black text-gray-900 dark:text-white uppercase pb-0 h-auto after:hidden">
            Update Book Details
          </h3>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Modify the catalog details for <span className="font-bold text-indigo-500">{book.title}</span>.
          </p>
        </div>

        {msg && (
          <div className={`mb-6 p-4 rounded-xl text-xs font-bold text-center border transition-all duration-300 ${
            msg.startsWith("✅")
              ? "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-450 dark:border-emerald-950/30"
              : "bg-rose-50 text-rose-500 border-rose-100 dark:bg-rose-950/20 dark:text-rose-455 dark:border-rose-950/30"
          }`}>
            {msg}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Title */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Book Title *</label>
              <input
                type="text"
                name="title"
                value={book.title || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="Title"
                required
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Author Name *</label>
              <input
                type="text"
                name="author"
                value={book.author || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="Author"
                required
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Retail Price ($) *</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={book.price || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="Price"
                required
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Inventory Stock *</label>
              <input
                type="number"
                name="stock"
                min="0"
                step="1"
                value={book.stock || 0}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="Stock"
                required
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Book Description *</label>
              <textarea
                name="description"
                value={book.description || ""}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium resize-none"
                placeholder="Description"
                required
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-100 dark:border-gray-850">
            {/* Update Trigger */}
            <button
              type="submit"
              disabled={updating}
              className="flex-1 py-3.5 px-8 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/15 disabled:from-gray-300 disabled:to-gray-300 dark:disabled:from-gray-800 dark:disabled:to-gray-800 transition-all border-none"
            >
              <Save size={16} />
              {updating ? "Updating..." : "Save Changes"}
            </button>

            {/* Delete Trigger */}
            <button
              type="button"
              onClick={handleDelete}
              className="py-3.5 px-8 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 rounded-xl shadow-lg shadow-rose-500/15 transition-all border-none"
            >
              <Trash2 size={16} />
              Delete Title
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateBook;