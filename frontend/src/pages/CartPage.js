import React from 'react';
import { useCart } from '../auth/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { API_URL } from '../config';

function CartPage() {
  const { cart, updateCart, removeFromCart } = useCart();

  const isEmpty = !cart || !cart.items || cart.items.length === 0;

  if (isEmpty) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center">
        <div className="p-6 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500 dark:text-indigo-400 rounded-full mb-6">
          <ShoppingBag size={48} className="animate-bounce" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-sm">
          Looks like you haven't added any books to your cart yet. Explore our catalog to find your next favorite read!
        </p>
        <Link
          to="/"
          className="px-6 py-3 font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-md transition-transform hover:scale-[1.02] border-none"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  // Calculate pricing totals
  const subtotal = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 0; // Free Shipping
  const tax = subtotal * 0.08; // 8% Tax
  const total = subtotal + shipping + tax;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      <div className="flex items-center gap-4 mb-8">
        <h3 className="m-0">Shopping Cart</h3>
        <span className="text-xs font-bold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-full">
          {cart.totalItems} Items
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.book._id}
              className="flex flex-col sm:flex-row items-center gap-4 p-5 bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-2xl hover:shadow-md transition-all duration-300"
            >
              {/* Cover Frame */}
              <Link to={`/bookDetails/${item.book._id}`} className="shrink-0">
                <img
                  src={`${API_URL}/images/${item.book?.coverImage}`}
                  className="rounded-xl w-20 h-28 object-cover border border-gray-100 dark:border-gray-800/20"
                  alt={item.book?.title}
                />
              </Link>

              {/* Description Pane */}
              <div className="flex-1 text-center sm:text-left">
                <Link to={`/bookDetails/${item.book._id}`}>
                  <h4 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-tight hover:text-indigo-500 transition-colors">
                    {item.book?.title}
                  </h4>
                </Link>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-1 mb-3">
                  by {item.book?.author}
                </p>

                {/* Price Display */}
                <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  Unit Price: <span className="text-indigo-600 dark:text-indigo-400">${item.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Quantity Controls & Delete Row */}
              <div className="flex sm:flex-col items-center gap-4 sm:gap-2 justify-between w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-gray-850">
                <div className="flex items-center gap-1.5 p-1 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/50 rounded-xl">
                  <button
                    disabled={item.quantity <= 1}
                    onClick={() => updateCart(item.book._id, item.quantity - 1)}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="w-8 text-center text-xs font-bold text-gray-850 dark:text-gray-200">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => updateCart(item.book._id, item.quantity + 1)}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-black text-gray-900 dark:text-gray-100">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  
                  <button
                    onClick={() => removeFromCart(item.book._id)}
                    className="p-2 rounded-xl text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 bg-transparent border-none shadow-none hover:shadow-none w-auto"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-500 hover:text-indigo-600 pt-2"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        {/* Totals Summary Panel */}
        <div className="p-6 bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-3xl shadow-lg shadow-indigo-500/5 dark:shadow-black/25">
          <h4 className="font-extrabold text-gray-950 dark:text-white text-lg mb-4 border-b border-gray-100 dark:border-gray-850 pb-3">
            Order Summary
          </h4>
          
          <div className="space-y-3.5 text-sm font-medium border-b border-gray-100 dark:border-gray-850 pb-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-gray-800 dark:text-gray-250">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Shipping</span>
              <span className="text-emerald-500 font-bold">Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Estimated Tax</span>
              <span className="text-gray-800 dark:text-gray-250">${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-4 mb-6">
            <span className="font-extrabold text-gray-950 dark:text-white">Order Total</span>
            <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => alert("Checkout integration placeholder")}
            className="w-full py-4 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/15 transition-transform hover:scale-[1.02] border-none"
          >
            <CreditCard size={16} /> Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;