import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { Edit2, Plus, Box, ArrowRight, BookOpen, Users, Eye } from 'lucide-react';
import { API_URL } from '../../config';

function Allbooks() {
  const [bookList, setBookList] = useState([]);
  const [stats, setStats] = useState({ userCount: 0, bookCount: 0, visitCount: 0 });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    const fetchBooksAndStats = async () => {
      try {
        const headers = {
          'Content-Type': 'application/json'
        };

        const resBooks = await fetch(`${API_URL}/admin/getBooks`, {
          method: "GET",
          credentials: "include",
          headers
        });

        if (resBooks.status === 401 || resBooks.status === 403) {
          setError('Not authorized');
          navigate("/", { replace: true });
          return;
        }

        if (!resBooks.ok) {
          throw new Error(`HTTP error! status: ${resBooks.status}`);
        }

        const dataBooks = await resBooks.json();
        setBookList(Array.isArray(dataBooks) ? dataBooks : []);

        // Fetch stats
        const resStats = await fetch(`${API_URL}/admin/stats`, {
          method: "GET",
          credentials: "include",
          headers
        });
        if (resStats.ok) {
          const dataStats = await resStats.json();
          setStats(dataStats);
        }
      } catch (error) {
        console.error("Error fetching admin data:", error);
        setError(error.message);
        navigate("/", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated && isAdmin) {
      fetchBooksAndStats();
    } else {
      console.log('Not authenticated or not admin');
      navigate("/", { replace: true });
    }
  }, [navigate, isAuthenticated, isAdmin]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-sm font-semibold text-rose-500 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/30 rounded-xl p-4 inline-block">
          Error loading inventory: {error}
        </p>
      </div>
    );
  }

  return (
    <div className="py-6">
      {/* Header section with add button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-gray-100 dark:border-gray-850">
        <div>
          <h3 className="m-0 text-xl font-black text-gray-900 dark:text-white uppercase pb-0 h-auto after:hidden">
            Book Inventory
          </h3>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Displaying all {bookList.length} titles currently active in the store catalog.
          </p>
        </div>

        <Link
          to="/admin/add-book"
          className="mt-4 sm:mt-0 px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-md transition-all text-center w-full sm:w-auto"
        >
          <Plus size={16} /> Add New Title
        </Link>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {/* Total Books Card */}
        <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-1">Total Books</span>
            <span className="text-2xl font-black text-gray-800 dark:text-white">{stats.bookCount}</span>
          </div>
          <div className="w-12 h-12 bg-indigo-550/10 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center rounded-xl">
            <BookOpen size={22} />
          </div>
        </div>

        {/* Total Users Card */}
        <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-6 rounded-2xl shadow-sm flex items-center justify-between cursor-pointer hover:border-indigo-550 dark:hover:border-indigo-500 transition-all duration-300" onClick={() => navigate("/admin/users")}>
          <div>
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-1">Registered Users</span>
            <span className="text-2xl font-black text-gray-800 dark:text-white">{stats.userCount}</span>
          </div>
          <div className="w-12 h-12 bg-rose-550/10 dark:bg-rose-500/10 text-rose-550 dark:text-rose-455 flex items-center justify-center rounded-xl">
            <Users size={22} />
          </div>
        </div>

        {/* Website Visits Card */}
        <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-1">Website Visits</span>
            <span className="text-2xl font-black text-gray-800 dark:text-white">{stats.visitCount}</span>
          </div>
          <div className="w-12 h-12 bg-emerald-550/10 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-xl">
            <Eye size={22} />
          </div>
        </div>
      </div>

      {bookList.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800/10 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
          <Box size={40} className="text-gray-400 mx-auto mb-4" />
          <h5 className="font-bold text-gray-700 dark:text-gray-300">Inventory is Empty</h5>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 mb-6">
            Get started by adding your first title to the database.
          </p>
          <Link
            to="/admin/add-book"
            className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl"
          >
            Add Book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bookList.map((book) => (
            <div
              key={book._id}
              className="flex flex-col justify-between p-4 bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-2xl hover:shadow-md transition-all duration-300 group relative"
            >
              <div>
                {/* Book cover wrapper */}
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900/40 mb-4 border border-gray-100 dark:border-gray-800/20">
                  <img
                    src={`${API_URL}/images/${book.coverImage}`}
                    className="w-full h-full object-cover"
                    alt={book.title}
                  />
                  {book.stock === 0 ? (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center text-white text-xs font-black tracking-widest uppercase">
                      Out of Stock
                    </div>
                  ) : book.stock <= 3 ? (
                    <div className="absolute top-2 left-2 bg-amber-500 text-white text-[9px] font-black px-2 py-0.5 rounded shadow-sm">
                      LOW STOCK ({book.stock})
                    </div>
                  ) : null}
                </div>

                <h5 className="font-bold text-gray-900 dark:text-gray-100 text-sm mb-0.5 truncate leading-tight">
                  {book.title}
                </h5>
                <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 mb-3 truncate">
                  by {book.author}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base font-black text-indigo-600 dark:text-indigo-400">
                    ${book.price?.toFixed(2)}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                    Stock: {book.stock}
                  </span>
                </div>

                <Link
                  to={`/admin/update-book/${book._id}`}
                  className="w-full py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold text-gray-700 dark:text-gray-200 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/40 dark:hover:bg-gray-800 border border-gray-150 dark:border-gray-800 rounded-xl transition-all"
                >
                  <Edit2 size={12} /> Manage Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Allbooks;