import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from './slices/authSlice';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const googleEnabled = useSelector((s) => s.auth.config?.googleEnabled);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b">
          <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
            <Link to="/" className="font-bold text-xl">Tiles Shop</Link>
            <div className="space-x-4 flex items-center">
              {user ? (
                <>
                  <span className="text-gray-700 text-sm">{user.email}</span>
                  <button onClick={() => dispatch(logoutUser())} className="text-blue-600">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-blue-600">Login</Link>
                  <Link to="/register" className="text-blue-600">Register</Link>
                </>
              )}
              {googleEnabled && (
                <a href={process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/auth/google` : '/api/auth/google'} className="text-blue-600">Google</a>
              )}
              <Link to="/cart" className="text-blue-600">Cart</Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
