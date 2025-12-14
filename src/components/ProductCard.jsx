import React from 'react';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-stone-100 group flex flex-col h-full">
      {/* Image Container - Link to Details */}
      <Link to={`/product/${product.id}`} className="relative h-64 bg-stone-100 overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-stone-700 shadow-sm">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          4.8
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">

        {/* --- THE FIX: Display 'type' instead of 'category' --- */}
        <div className="text-xs font-semibold text-green-600 mb-2 uppercase tracking-wider">
          {product.category}
        </div>

        {/* Title Link */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-stone-800 mb-2 hover:text-green-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-stone-500 text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
          <span className="text-xl font-bold text-stone-900">
            {product.price} DA
          </span>

          {/* Button links to Details Page */}
          <Link
            to={`/product/${product.id}`}
            className="flex items-center gap-2 bg-stone-100 hover:bg-green-600 hover:text-white text-stone-700 px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium"
          >
            <Eye size={18} />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;