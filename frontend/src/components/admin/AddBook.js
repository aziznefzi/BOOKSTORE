import React, { useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, PlusCircle, ArrowLeft, Upload, FileImage } from 'lucide-react';
import { API_URL } from '../../config';

function AddBook() {
  const [categories, setCategories] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [msg, setMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    discountPercent: "0",
    isFeautred: false,
    isOnSale: false,
    coverImage: null,
  });

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated || !isAdmin) {
      navigate("/", { replace: true });
      return;
    }
    const loadCats = async () => {
      try {
        const res = await fetch(`${API_URL}/category/getCategories`, {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : (data?.categories || []));
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoadingCats(false);
      }
    };

    loadCats();
  }, [loading, isAuthenticated, isAdmin, navigate]);

  // Handle message fade out
  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => setMsg(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  const onChange = (e) => {
    const { name, type, value, checked, files } = e.target;

    if (type === "file") {
      const file = files?.[0] || null;
      setForm((p) => ({ ...p, [name]: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
      return;
    }

    if (type === "checkbox") {
      setForm((p) => ({ ...p, [name]: checked }));
      return;
    }

    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!isAuthenticated || !isAdmin) {
      navigate('/', { replace: true });
      return;
    }

    if (!form.title || !form.author || !form.description || !form.price || !form.stock) {
      setMsg("❌ All starred fields (* title, author, description, price, stock) are required.");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("author", form.author);
    fd.append("description", form.description);
    fd.append("price", String(form.price));
    fd.append("stock", String(form.stock));
    fd.append("discountPercent", String(form.discountPercent));
    if (form.category) fd.append("category", form.category);

    fd.append("isFeautred", String(form.isFeautred));
    fd.append("isOnSale", String(form.isOnSale));

    if (form.coverImage) fd.append("coverImage", form.coverImage);

    try {
      setSubmitting(true);
      const res = await fetch(`${API_URL}/admin/createBook`, {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401 || res.status === 403) {
        setMsg('❌ Not authorized');
        navigate('/', { replace: true });
        return;
      }

      if (!res.ok) {
        throw new Error(data?.error || "Failed to create book");
      }
      setMsg("✅ Title added successfully to catalog!");

      setForm({
        title: "",
        author: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        discountPercent: "0",
        isFeautred: false,
        isOnSale: false,
        coverImage: null,
      });
      setPreview(null);
    } catch (err) {
      setMsg("❌ " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;
  if (!isAuthenticated || !isAdmin) return null;

  return (
    <div className="py-6">
      {/* Header link */}
      <button
        onClick={() => navigate("/admin")}
        className="mb-8 p-0 flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-indigo-500 dark:text-gray-400 dark:hover:text-indigo-400 bg-transparent border-none shadow-none hover:shadow-none hover:transform-none w-auto"
      >
        <ArrowLeft size={14} /> Back to Catalog
      </button>

      <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-6 sm:p-8 rounded-3xl shadow-lg shadow-indigo-500/5 dark:shadow-black/20">
        <div className="mb-8">
          <h3 className="m-0 text-lg font-black text-gray-900 dark:text-white uppercase pb-0 h-auto after:hidden">
            Register New Title
          </h3>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Fill out the information below to add a new book to the storefront inventory database.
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

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Title */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Book Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="e.g. The Great Gatsby"
                required
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Author Name *</label>
              <input
                name="author"
                value={form.author}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="e.g. F. Scott Fitzgerald"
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
                value={form.price}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="e.g. 14.99"
                required
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Initial Stock *</label>
              <input
                type="number"
                name="stock"
                min="0"
                step="1"
                value={form.stock}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="e.g. 50"
                required
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Book Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={onChange}
                rows={4}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium resize-none"
                placeholder="Write a compelling editorial description of the title..."
                required
              />
            </div>

            {/* Category Dropdown */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={onChange}
                disabled={loadingCats}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
              >
                <option value="">{loadingCats ? "Loading..." : "Select catalog category"}</option>
                {categories?.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Discount Percent */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Discount Percentage (%)</label>
              <input
                type="number"
                name="discountPercent"
                min="0"
                max="100"
                step="1"
                value={form.discountPercent}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
                placeholder="e.g. 20 (for 20% off)"
              />
            </div>

            {/* Status Toggles */}
            <div className="flex flex-wrap items-center gap-6 md:col-span-2 py-2">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isFeautred"
                  checked={form.isFeautred}
                  onChange={onChange}
                  className="h-4.5 w-4.5 rounded border-gray-300 dark:border-gray-800 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Feature this book on Homepage</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isOnSale"
                  checked={form.isOnSale}
                  onChange={onChange}
                  className="h-4.5 w-4.5 rounded border-gray-300 dark:border-gray-800 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Mark as "On Sale"</span>
              </label>
            </div>

            {/* Cover File Upload Card */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Cover Image File</label>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 p-6 border-2 border-dashed border-gray-250 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-900/10">
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <Upload size={32} className="text-gray-400 mb-2" />
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-300">Upload cover image</p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">Supports PNG, JPG, or JPEG</p>
                  
                  <input
                    type="file"
                    name="coverImage"
                    accept="image/*"
                    onChange={onChange}
                    className="mt-4 block w-full max-w-[220px] text-xs text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-indigo-55 file:text-indigo-600 dark:file:bg-indigo-950/20 dark:file:text-indigo-400 hover:file:bg-indigo-100"
                  />
                </div>

                {/* Preview Frame */}
                {preview ? (
                  <div className="shrink-0 flex flex-col items-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">Image Preview</span>
                    <img
                      src={preview}
                      alt="cover preview"
                      className="h-28 w-20 object-cover rounded-xl border border-gray-200 dark:border-gray-850 shadow-md"
                    />
                  </div>
                ) : (
                  <div className="shrink-0 h-28 w-20 flex flex-col items-center justify-center border border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-gray-300 dark:text-gray-800 bg-gray-100/50 dark:bg-gray-900/10">
                    <FileImage size={24} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-gray-850">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto py-3.5 px-8 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/15 disabled:from-gray-300 disabled:to-gray-300 dark:disabled:from-gray-800 dark:disabled:to-gray-800 transition-all border-none"
            >
              <PlusCircle size={16} />
              {submitting ? "Creating Book..." : "Create Book Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;