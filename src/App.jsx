import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import CartPanel from './components/CartPanel';
import ScrollToTop from './components/ScrollToTop';

// Page Imports
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import OurStory from './pages/OurStory';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import FAQ from './pages/FAQ';
import Policy from './pages/Policy';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Helper to scroll to top on route change */}
        <ScrollToTop />

        {/* Global Cart Panel (Slide-over) */}
        <CartPanel />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/story" element={<OurStory />} />
          <Route path="/contact" element={<Contact />} />

          {/* Transaction Pages */}
          <Route path="/checkout" element={<Checkout />} />

          {/* Utility Pages */}
          <Route path="/faq" element={<FAQ />} />
          <Route path="/policy" element={<Policy />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;