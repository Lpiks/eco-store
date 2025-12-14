import React from 'react';
import Navbar from '../components/Navbar';
import Features from '../components/Features';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard'; // Import ProductCard
import { products } from '../constants'; // Import your data
import { Link } from 'react-router-dom';

const Home = () => {
    // Take only the first 4 items for the Home page
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="min-h-screen bg-stone-50 font-sans">
            <Navbar />

            {/* Hero Section */}
            <div className="pt-32 pb-16 px-4 max-w-7xl mx-auto text-center">
                <span className="text-green-600 font-semibold tracking-wider uppercase text-sm bg-green-50 px-3 py-1 rounded-full">
                    100% Natural & Sustainable
                </span>
                <h2 className="text-5xl md:text-6xl font-bold text-stone-800 mt-6 mb-6">
                    Good for You,<br /> Good for the <span className="text-green-600">Planet</span>.
                </h2>
                <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-10">
                    Shop our verified organic essentials. Plastic-free packaging and ethically sourced ingredients.
                </p>
                <Link to="/products">
                    <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-green-200">
                        Shop Now
                    </button>
                </Link>
            </div>

            <Features />

            {/* Featured Products Section (Limited to 4) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-stone-800">New Arrivals</h3>
                    {/* Link to the full products page */}
                    <Link to="/products" className="text-green-600 font-medium hover:underline">
                        View All
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;