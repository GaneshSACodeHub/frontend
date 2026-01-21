import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';

function App() {
    return (
        <CartProvider>
            <Router>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <div className="flex-grow bg-slate-50">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/product/:id" element={<ProductDetails />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/admin" element={<Admin />} />
                        </Routes>
                    </div>
                    <footer className="bg-white py-6 text-center text-gray-500">
                        &copy; 2026 LuxeModa. All rights reserved.
                    </footer>
                </div>
            </Router>
        </CartProvider>
    );
}

export default App;
