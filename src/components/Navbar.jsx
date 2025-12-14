import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // <--- Import hook

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setIsCartOpen, cartCount } = useCart(); // <--- Get function & count

  return (
    <nav className="fixed w-full z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="bg-green-600 p-1.5 rounded-lg text-white">
              <Leaf size={20} fill="currentColor" />
            </div>
            <h1 className="text-2xl font-bold text-stone-800 tracking-tight">ECO STORE</h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center font-medium">
            <Link to="/" className="text-stone-600 hover:text-green-700 transition-colors">Home</Link>
            <Link to="/products" className="text-stone-600 hover:text-green-700 transition-colors">Organic Products</Link>
            <Link to="/story" className="text-stone-600 hover:text-green-700 transition-colors">Our Story</Link>
            <Link to="/contact" className="text-stone-600 hover:text-green-700 transition-colors">Contact</Link>

            {/* CART BUTTON - NOW FUNCTIONAL */}
            <button
              onClick={() => setIsCartOpen(true)} // Opens the panel
              className="relative p-2 text-stone-600 hover:text-green-700 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-green-600 rounded-full border-2 border-stone-50">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Cart Icon */}
            <button onClick={() => setIsCartOpen(true)} className="relative text-stone-600">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 text-[10px] font-bold text-white bg-green-600 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600 hover:text-green-700 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-stone-50 border-b border-stone-200 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" className="block px-3 py-3 text-stone-600 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/products" className="block px-3 py-3 text-stone-600 font-medium" onClick={() => setIsOpen(false)}>Organic Products</Link>
            <Link to="/story" className="block px-3 py-3 text-stone-600 font-medium" onClick={() => setIsOpen(false)}>Our Story</Link>
            <Link to="/contact" className="block px-3 py-3 text-stone-600 font-medium" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;