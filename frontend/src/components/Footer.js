import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Youtube, HelpCircle, Mail, MapPin, Phone } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-[#070b13] text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800/40 transition-colors duration-300">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-24 xl:px-32 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-rose-500 bg-clip-text text-transparent tracking-tight">
                BOOKSTORE
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 leading-relaxed font-medium">
              Your premium destination for discovering exceptional literature, digital guides, and educational materials.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors" aria-label="Github">
                <Github size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors" aria-label="Youtube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-200 uppercase tracking-wider mb-4 pb-0 h-auto after:hidden">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  Home Collection
                </Link>
              </li>
              <li>
                <Link to="/on-sale" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  On Sale Books
                </Link>
              </li>
              <li>
                <Link to="/discount" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  Special Discounts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service Col */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-200 uppercase tracking-wider mb-4 pb-0 h-auto after:hidden">
              Customer Care
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href="#" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  Track Your Order
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-200 uppercase tracking-wider mb-4 pb-0 h-auto after:hidden">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-500">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-indigo-500 shrink-0" />
                <span>123 Bookish Street, NYC</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-indigo-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-indigo-500 shrink-0" />
                <span>support@bookstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-gray-200 dark:border-gray-800/40" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-gray-500 dark:text-gray-500 font-medium">
            © {new Date().getFullYear()} BOOKSTORE. All Rights Reserved.
          </span>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;