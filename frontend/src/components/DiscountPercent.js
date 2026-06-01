import React, { useEffect, useState } from 'react';
import { useCart } from '../auth/CartContext';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { API_URL } from '../config';

function DiscountPercent() {
  const [bookList, setBookList] = useState([]);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`${API_URL}/books/getBooks`)
      .then(res => res.json())
      .then(data => setBookList(data))
      .catch(err => console.error("Error fetching books:", err));
  }, []);

  // Handle message fade out
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const discountPercent = bookList?.filter(book => book.discountPercent > 0);

  return (
    <div className="mt-16 mb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <h3 className="m-0">Special Discounts</h3>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-2 md:mt-0">
          Unrivaled savings on selected literary collections.
        </p>
      </div>

      {message && (
        <div className="mb-6 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 text-sm font-bold text-center border border-indigo-100 dark:border-indigo-950/30 transition-all duration-300 animate-fade-in">
          {message}
        </div>
      )}

      {discountPercent?.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-500 font-semibold">
          No discounts currently active.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {discountPercent?.slice(0, 4).map((book) => {
            const finalPrice = book.price - (book.price * Number(book.discountPercent)) / 100;
            return (
              <div
                key={book._id}
                className="flex flex-col justify-between p-4 bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-2xl hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group"
              >
                <Link to={`/bookDetails/${book?._id}`} className="block group/link">
                  {/* Fixed Ratio Cover Container with zoom hover */}
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900/40 mb-4 border border-gray-100 dark:border-gray-800/20">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/link:scale-105"
                      src={`${API_URL}/images/${book.coverImage}`}
                      alt={book.title}
                    />
                    <div className="absolute top-2.5 left-2.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-sm">
                      -{book.discountPercent}% OFF
                    </div>
                    {book.stock <= 3 && book.stock > 0 && (
                      <div className="absolute top-2.5 right-2.5 bg-amber-500/90 backdrop-blur-sm text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-sm">
                        ONLY {book.stock} LEFT
                      </div>
                    )}
                  </div>

                  <h5 className="font-bold text-gray-900 dark:text-gray-100 text-base mb-1 truncate leading-tight group-hover/link:text-indigo-500 transition-colors">
                    {book.title}
                  </h5>
                  <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-3">
                    {book?.author}
                  </p>
                </Link>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-black text-rose-500 dark:text-rose-400">
                        ${finalPrice.toFixed(2)}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 line-through font-semibold">
                        ${book.price?.toFixed(2)}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                      Stock: {book.stock}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(book._id);
                      setBookList(prev => prev.map(b => b._id === book._id ? { ...b, stock: b.stock - 1 } : b));
                      setMessage("Book added to cart successfully!");
                    }}
                    disabled={book.stock === 0}
                    className="w-full py-3 flex items-center justify-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-md disabled:from-gray-300 disabled:to-gray-300 dark:disabled:from-gray-800 dark:disabled:to-gray-800 transition-all border-none"
                  >
                    <ShoppingCart size={14} />
                    {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DiscountPercent;
