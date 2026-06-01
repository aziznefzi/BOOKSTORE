import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useCart } from '../auth/CartContext';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { API_URL } from '../config';

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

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
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">Book not found.</h4>
        <Link to="/" className="text-indigo-600 hover:text-indigo-500 font-semibold flex items-center justify-center gap-2">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 p-0 flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 bg-transparent border-none shadow-none hover:shadow-none hover:transform-none w-auto"
      >
        <ArrowLeft size={16} /> Back to previous
      </button>

      {/* Main product panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg shadow-indigo-500/5 dark:shadow-black/20">
        
        {/* Cover Column */}
        <div className="flex justify-center w-full">
          <div className="relative aspect-[3/4] w-full max-w-[340px] rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-850 shadow-md">
            <img
              className="w-full h-full object-cover"
              src={`${API_URL}/images/${book.coverImage}`}
              alt={book.title}
            />
            {book.discountPercent > 0 && (
              <div className="absolute top-4 left-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-black px-3 py-1 rounded-lg shadow-sm">
                -{book.discountPercent}% OFF
              </div>
            )}
          </div>
        </div>

        {/* Details Column */}
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Category Pill */}
            {book.category?.name && (
              <span className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-black rounded-lg uppercase tracking-wider mb-4 border border-indigo-100/50 dark:border-indigo-950/20">
                {book.category.name}
              </span>
            )}

            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 mb-2 leading-tight tracking-tight">
              {book.title}
            </h2>
            
            <p className="text-base font-semibold text-gray-500 dark:text-gray-400 mb-6">
              by <span className="text-gray-700 dark:text-gray-300 font-bold">{book.author}</span>
            </p>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-8">
              {book.description || "No description available for this premium literary work."}
            </p>

            {/* Price and Stock Indicator */}
            <div className="flex items-center gap-6 mb-8 border-y border-gray-100 dark:border-gray-850 py-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400">
                    ${(book.discountPercent > 0 
                      ? (book.price - (book.price * Number(book.discountPercent)) / 100) 
                      : book.price
                    ).toFixed(2)}
                  </span>
                  {book.discountPercent > 0 && (
                    <span className="text-sm text-gray-400 line-through font-semibold">
                      ${book.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              <div className="w-[1px] h-10 bg-gray-200 dark:bg-gray-800" />

              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Availability</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${book.stock > 0 ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                  <span className={`text-sm font-bold ${book.stock > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"}`}>
                    {book.stock > 0 ? `${book.stock} Books Left` : "Out of Stock"}
                  </span>
                </div>
              </div>
            </div>

            {/* Micro value badges */}
            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="flex flex-col items-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/10 border border-gray-100/50 dark:border-gray-800/30">
                <Truck size={18} className="text-indigo-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/10 border border-gray-100/50 dark:border-gray-800/30">
                <ShieldCheck size={18} className="text-indigo-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Secure Checkout</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/10 border border-gray-100/50 dark:border-gray-800/30">
                <RefreshCw size={18} className="text-indigo-500 mb-1" />
                <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Easy Returns</span>
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                addToCart(book._id);
                setBook(prev => ({ ...prev, stock: prev.stock - 1 }));
                setMessage("Added to Cart Successfully!");
              }}
              disabled={book.stock === 0}
              className="w-full py-4 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/15 disabled:from-gray-300 disabled:to-gray-300 dark:disabled:from-gray-800 dark:disabled:to-gray-800 transition-all border-none"
            >
              <ShoppingCart size={16} />
              {book.stock === 0 ? "Out of Stock" : "Add to Shopping Cart"}
            </button>

            {message && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold text-center border border-emerald-100 dark:border-emerald-950/30 transition-all animate-fade-in">
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;