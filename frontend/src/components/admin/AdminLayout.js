import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Menu, X, BookOpen, PlusCircle, Users, Home, Sun, Moon, ArrowLeft } from "lucide-react";
import { useThemeMode } from '../../context/ThemeContext';

function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { mode, toggleTheme } = useThemeMode();
  const navigate = useNavigate();

  const activeLinkClass = ({ isActive }) => 
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
      isActive 
        ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-500/20" 
        : "text-slate-400 dark:text-gray-400 hover:text-white dark:hover:text-white hover:bg-slate-800/50 dark:hover:bg-gray-800/50"
    }`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#0b0f19]/80 shadow-sm border-b border-gray-150/40 dark:border-gray-800/40 backdrop-blur-md h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <button 
            className="md:hidden p-2 rounded-xl text-gray-650 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"  
            aria-label="Open sidebar" 
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </button>
          
          <h4 className="font-extrabold text-base tracking-tight m-0 uppercase bg-gradient-to-r from-indigo-600 to-rose-500 bg-clip-text text-transparent">
            Admin Portal
          </h4>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors bg-transparent border-none w-auto shadow-none hover:shadow-none hover:transform-none"
            aria-label="Toggle Theme"
          >
            {mode === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
          </button>
        </div>
      </header>

      {/* Main Responsive Body Container */}
      <div className="flex flex-1 relative">
        {/* Sidebar Drawer Overlay */}
        {open && (
          <div 
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Sidebar Panel */}
        <aside 
          className={`fixed md:sticky top-16 z-40 h-[calc(100vh-64px)] w-64 bg-slate-900 dark:bg-gray-950 border-r border-slate-800 dark:border-gray-900 flex flex-col p-4 space-y-6 transition-transform duration-350 ${
            open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          {/* Mobile close button */}
          <button
            className="absolute top-4 right-4 md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 bg-transparent border-none w-auto shadow-none hover:shadow-none"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>

          <div className="pt-4 md:pt-0">
            <span className="text-[10px] font-black text-slate-500 dark:text-gray-500 tracking-widest uppercase px-4 block mb-3">
              Management Menu
            </span>
            <nav className="flex flex-col gap-2">
              <NavLink to="/admin" end onClick={() => setOpen(false)} className={activeLinkClass}>
                <BookOpen size={16} />
                <span>See All Books</span>
              </NavLink>
              
              <NavLink to="/admin/add-book" onClick={() => setOpen(false)} className={activeLinkClass}>
                <PlusCircle size={16} />
                <span>Add New Book</span>
              </NavLink>

              <NavLink to="/admin/users" onClick={() => setOpen(false)} className={activeLinkClass}>
                <Users size={16} />
                <span>User Accounts</span>
              </NavLink>
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-800/80 dark:border-gray-900">
            <button
              onClick={() => {
                setOpen(false);
                navigate("/");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800/40 rounded-xl bg-transparent border-none shadow-none hover:shadow-none text-left"
            >
              <Home size={16} />
              <span>Exit Dashboard</span>
            </button>
          </div>
        </aside>

        {/* Dashboard Main Workspace */}
        <main className="flex-1 p-6 md:p-8 min-w-0">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;