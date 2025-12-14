import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Star, ShieldCheck, Leaf } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CheckModel from '../components/CheckModel';
import { products } from '../constants';
import { useCart } from '../context/CartContext'; // <--- 1. Import hook

const ProductDetails = () => {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart(); // <--- 2. Get addToCart function

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <h2 className="text-2xl font-bold text-stone-800">Product not found</h2>
      </div>
    );
  }

  const handleIncrease = () => setQuantity(prev => prev + 1);
  const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Navbar />

      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="inline-flex items-center text-stone-500 hover:text-green-600 mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Back to Shop
        </Link>

        {/* --- MAIN PRODUCT SECTION --- */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-[500px] md:h-auto bg-stone-100 relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center bg-white">

              <div className="border-b border-stone-100 pb-6 mb-6">
                <div className="flex justify-between items-start">
                  <span className="text-green-600 font-bold uppercase tracking-wider text-xs bg-green-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-stone-400 text-sm font-medium bg-stone-50 px-2 py-1 rounded">In Stock</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mt-4 mb-3">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3">
                  <div className="flex text-yellow-400">
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                  </div>
                  <span className="text-stone-400 text-sm border-l border-stone-200 pl-3">
                    128 Verified Reviews
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl font-extrabold text-stone-900">{product.price} DA</span>
                </div>

                <p className="text-stone-600 leading-relaxed text-base">
                  {product.description}
                </p>
              </div>

              <div className="space-y-6 mb-8">
                {/* Quantity Selector */}
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-stone-700 text-sm">Quantity:</span>
                  <div className="flex items-center border border-stone-200 rounded-lg select-none">
                    <button onClick={handleDecrease} className="px-3 py-1 text-stone-500 hover:bg-stone-100 transition text-lg font-medium">-</button>
                    <span className="px-3 py-1 font-bold text-stone-800 text-base min-w-[2rem] text-center">{quantity}</span>
                    <button onClick={handleIncrease} className="px-3 py-1 text-stone-500 hover:bg-stone-100 transition text-lg font-medium">+</button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-600 bg-stone-50 px-3 py-2 rounded-lg border border-stone-100">
                    <Leaf size={14} className="text-green-600" /> 100% Organic
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-600 bg-stone-50 px-3 py-2 rounded-lg border border-stone-100">
                    <ShieldCheck size={14} className="text-green-600" /> Quality Verified
                  </div>
                </div>
              </div>

              {/* --- ACTION BUTTONS ROW --- */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* 3. Add to Cart Button */}
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all border border-stone-200"
                >
                  <ShoppingBag size={22} />
                  Add to Cart
                </button>

                {/* Buy Now Button */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-200"
                >
                  Buy Now
                </button>
              </div>

              <p className="text-center text-xs text-stone-400 mt-4">
                Free shipping on orders over 5000 DA
              </p>
            </div>
          </div>
        </div>

        {/* --- DETAILED INFO TABS --- */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 md:p-12">
          <div className="flex flex-wrap gap-8 border-b border-stone-200 pb-4 mb-8">
            {['description', 'specs', 'care'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-lg font-bold capitalize pb-4 border-b-2 transition-colors ${activeTab === tab
                    ? "text-green-600 border-green-600"
                    : "text-stone-400 border-transparent hover:text-stone-600"
                  }`}
              >
                {tab === 'specs' ? 'Specifications' : tab}
              </button>
            ))}
          </div>

          <div className="min-h-[200px] text-stone-600 leading-relaxed text-lg">
            {activeTab === 'description' && (
              <div className="animate-in fade-in duration-300">
                <p>{product.longDescription}</p>
                <p className="mt-4">We believe in transparency. That's why every detail of this product has been carefully considered to minimize environmental impact while maximizing quality.</p>
              </div>
            )}
            {activeTab === 'specs' && (
              <div className="animate-in fade-in duration-300">
                <ul className="space-y-4">
                  {product.specs && product.specs.map((spec, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-2 h-2 mt-2.5 bg-green-500 rounded-full flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'care' && (
              <div className="animate-in fade-in duration-300">
                <p className="mb-4 font-medium text-stone-800">How to care for your {product.name}:</p>
                <p>{product.care}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />

      <CheckModel
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
        quantity={quantity}
      />
    </div>
  );
};

export default ProductDetails;