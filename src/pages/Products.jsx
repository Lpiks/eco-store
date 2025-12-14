import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { products } from '../constants';
import { useLocation } from 'react-router-dom'; // <--- 1. We add this

const Products = () => {
    const location = useLocation();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [pageTitle, setPageTitle] = useState("Our Organic Collection");

    // 2. We extract categories dynamically like you did before
    const categories = ["All", ...new Set(products.map(product => product.category))];

    // 3. This Effect listens to the Footer Links (?filter=sale)
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const filterType = queryParams.get('filter');

        if (filterType === 'sale') {
            setSelectedCategory('sale');
            setPageTitle("On Sale");
        }
        else if (filterType === 'best') {
            setSelectedCategory('best');
            setPageTitle("Best Sellers");
        }
        else if (filterType === 'new') {
            setSelectedCategory('new');
            setPageTitle("New Arrivals");
        }
        else {
            // If no filter, reset to All (or keep current if user clicked a button)
            if (['sale', 'best', 'new'].includes(selectedCategory)) {
                setSelectedCategory("All");
                setPageTitle("Our Organic Collection");
            }
        }

        window.scrollTo(0, 0);
    }, [location.search]); // Runs when URL changes

    // 4. The Unified Filter Logic
    const filteredProducts = products.filter(product => {
        // Case A: Footer "Special" Filters (Simulated)
        if (selectedCategory === 'sale') return [2, 3].includes(product.id);
        if (selectedCategory === 'best') return [1, 4].includes(product.id);
        if (selectedCategory === 'new') return [3, 4].includes(product.id);

        // Case B: Standard Category Buttons
        if (selectedCategory === "All") return true;
        return product.category === selectedCategory;
    });

    // Helper to handle button clicks (resets title)
    const handleCategoryClick = (category) => {
        setSelectedCategory(category);
        setPageTitle("Our Organic Collection");
        // Optional: clear the URL parameter so it looks clean
        window.history.pushState({}, '', '/products');
    };

    return (
        <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
            <Navbar />

            <div className="pt-32 pb-12 px-4 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold text-stone-800 mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {pageTitle}
                </h1>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => handleCategoryClick(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category
                                    ? "bg-green-600 text-white shadow-md transform scale-105"
                                    : "bg-white text-stone-600 border border-stone-200 hover:border-green-600 hover:text-green-600"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-stone-100">
                        <p className="text-stone-400 text-lg">No products found in this selection.</p>
                        <button
                            onClick={() => handleCategoryClick("All")}
                            className="text-green-600 font-bold mt-2 hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Products;