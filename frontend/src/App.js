import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import { Route, Routes, useLocation } from 'react-router-dom';
import AdminLayout from './components/admin/AdminLayout';
import AddBook from './components/admin/AddBook';
import AllBooks from './components/admin/AllBooks';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookDetails from './pages/BookDetails';
import { AuthProvider } from './auth/AuthContext';
import { CartProvider } from './auth/CartContext';
import CartPage from './pages/CartPage';
import UpdateBook from './components/admin/UpdateBook';
import AllUsers from './components/admin/AllUsers';
import DiscountPercent from './components/DiscountPercent';

import OnSaleProducts from './components/OnSaleProducts';
import Footer from './components/Footer';
import { API_URL } from './config';

function App() {

  const location = useLocation()

  useEffect(() => {
    fetch(`${API_URL}/admin/track-visit`, {
      method: "POST"
    }).catch(err => console.error("Error tracking visit:", err));
  }, []);

  const hideHeader = /^\/admin(\/|$)/.test(location.pathname)
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-slate-100 dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
          {!hideHeader && <Header />}
          <main className={`flex-grow ${!hideHeader ? "pt-24" : ""}`}>
            <Routes>
              <Route path="/" element = {  <Home/>}/>
              <Route path="/login" element = {  <Login/>}/>
              <Route path="/signup" element = {  <Signup/>}/>
              <Route path="/cart" element = {  <CartPage/>}/>
              <Route path="/on-sale" element = {  <OnSaleProducts/>}/>
              <Route path="/discount" element = {  <DiscountPercent/>}/>
              <Route path="/bookDetails/:id" element = {  <BookDetails/>}/>
              <Route  path="/admin" element={<AdminLayout />}>
                <Route path="add-book" element={<AddBook />} />  
                <Route path="users" element={<AllUsers />} />  
                <Route index  element={<AllBooks />} /> 
                <Route path="/admin/update-book/:id"  element={<UpdateBook/>} /> 
              </Route>
            </Routes>
          </main>
          <Footer/>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
