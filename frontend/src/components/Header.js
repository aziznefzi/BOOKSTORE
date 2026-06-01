import React from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBasket, Sun, Moon, Menu, X, User } from 'lucide-react';
import { useCart } from '../auth/CartContext';
import { useThemeMode } from '../context/ThemeContext';

function Header() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { cart } = useCart();
  const { mode, toggleTheme } = useThemeMode();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'On Sale', path: '/on-sale' },
    { name: 'Discounted', path: '/discount' },
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderUserActions = () => {
    if (!isAuthenticated) {
      return (
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
            aria-label="Toggle Theme"
          >
            {mode === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-700" />}
          </button>

          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl transition-all shadow-none hover:shadow-none hover:transform-none w-auto"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-sm hover:shadow-indigo-500/10 transition-all w-auto"
          >
            Signup
          </button>
        </div>
      );
    }

    return (
      <div className="hidden md:flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
          aria-label="Toggle Theme"
        >
          {mode === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-700" />}
        </button>

        {/* User profile identifier */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800">
          <User size={16} className="text-indigo-500 dark:text-indigo-400" />
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            {user?.name}
          </span>
        </div>

        {isAdmin ? (
          <button
            className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-xl shadow-sm w-auto"
            onClick={() => navigate("/admin")}
          >
            Manage Dashboard
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ShoppingBasket size={22} />
              {cart && cart.totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-sm animate-pulse">
                  {cart.totalItems}
                </span>
              )}
            </Link>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-rose-500 dark:hover:text-rose-400 bg-transparent hover:bg-rose-50/50 dark:hover:bg-rose-950/20 border-none w-auto shadow-none hover:shadow-none hover:transform-none"
        >
          Logout
        </button>
      </div>
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 lg:px-24 xl:px-32 transition-all duration-300 z-50 ${
        isScrolled
          ? "bg-white/80 dark:bg-[#0b0f19]/80 shadow-sm border-b border-gray-150/40 dark:border-gray-800/40 backdrop-blur-md py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 shrink-0">
        <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-rose-500 bg-clip-text text-transparent tracking-tight">
          BOOKSTORE
        </span>
      </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 relative py-1 group"
          >
            {link.name}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 dark:bg-indigo-400 transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </div>

      {/* Desktop User Panel */}
      {renderUserActions()}

      {/* Mobile Bar Right (Hamburger + Theme Switch) */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
          aria-label="Toggle Theme"
        >
          {mode === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-700" />}
        </button>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 w-full h-screen bg-white dark:bg-[#0b0f19] text-base flex flex-col md:hidden items-center justify-center gap-6 font-semibold transition-all duration-500 z-40 ${
          isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <button
          className="absolute top-5 right-6 p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 bg-transparent border-none w-auto shadow-none hover:shadow-none"
          onClick={() => setIsMenuOpen(false)}
        >
          <X size={24} />
        </button>

        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="text-lg text-gray-800 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {link.name}
          </Link>
        ))}

        <div className="h-[1px] w-1/3 bg-gray-100 dark:bg-gray-800 my-2" />

        {isAuthenticated ? (
          <div className="flex flex-col items-center gap-4 w-full px-8">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Logged in as <strong className="text-gray-700 dark:text-gray-200">{user?.name}</strong>
            </span>
            {isAdmin ? (
              <button
                className="w-full max-w-[240px] py-3 text-sm font-bold text-white bg-indigo-600 rounded-xl text-center"
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate("/admin");
                }}
              >
                Manage Dashboard
              </button>
            ) : (
              <Link
                to="/cart"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full max-w-[240px] py-3 text-sm font-bold text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl"
              >
                <ShoppingBasket size={18} />
                Cart ({cart?.totalItems || 0})
              </Link>
            )}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                handleLogout();
              }}
              className="w-full max-w-[240px] py-3 text-sm font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/20 rounded-xl border-none"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 w-full px-8 max-w-[320px]">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                navigate("/login");
              }}
              className="w-full py-3 text-sm font-bold text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl border-none"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                navigate("/signup");
              }}
              className="w-full py-3 text-sm font-bold text-white bg-indigo-600 rounded-xl border-none"
            >
              Signup
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Header;