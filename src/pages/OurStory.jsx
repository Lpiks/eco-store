import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Heart, Globe, Users } from 'lucide-react';

// 1. Import your local image
// Note: Ensure the file name matches exactly what is in your folder (case sensitive)
import storyImage from '../assets/eco friendly products.jpg';

const OurStory = () => {
    return (
        <div className="min-h-screen bg-stone-50 font-sans">
            <Navbar />

            {/* Header / Hero */}
            <div className="bg-stone-900 text-white pt-32 pb-20 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Rooted in Nature</h1>
                <p className="text-xl text-stone-300 max-w-2xl mx-auto">
                    We didn't just want to build a store. We wanted to build a better way to live.
                </p>
            </div>

            {/* Section 1: The Origin (Text + Image) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Text Column */}
                    <div>
                        <span className="text-green-600 font-bold uppercase tracking-wider text-sm">Who We Are</span>
                        <h2 className="text-3xl font-bold text-stone-800 mt-2 mb-6">Small Choices, Big Impact.</h2>
                        {/* Paragraph 1: The Problem (The "Spark") */}
                        <p className="text-stone-600 mb-6 leading-relaxed">
                            It started with a frustrating realization standing in a supermarket aisle: <em>"Why is it so hard to make the right choice?"</em> We realized that living sustainably often felt like a sacrifice—either the products were too expensive, ineffective, or wrapped in the very plastic we were trying to avoid. We wanted to change that narrative.
                        </p>

                        {/* Paragraph 2: The Mission (The "Engineering" Mindset) */}
                        <p className="text-stone-600 mb-6 leading-relaxed">
                            Founded in 2024, Eco Store isn't just a shop; it's a commitment to better living. We combine modern design with traditional, natural materials to create alternatives that actually work. We believe that sustainability shouldn't be a luxury reserved for a few—it should be the standard accessible to everyone, across every Wilaya.
                        </p>

                        {/* Paragraph 3: The Promise (The Quality) */}
                        <p className="text-stone-600 leading-relaxed">
                            We take "Greenwashing" seriously. That's why every product on our shelves undergoes a rigorous vetting process. From the pH balance of our solid shampoos to the biodegradable fibers of our bags, we ensure that what you buy is safe for your home and harmless to the Earth. No hidden chemicals, no plastic fillers—just pure, honest ingredients.
                        </p>
                    </div>

                    {/* Image Column */}
                    <div className="relative">
                        {/* FIX APPLIED: h-[400px] md:h-[500px] limits the height so it doesn't break the layout */}
                        <img
                            src={storyImage}
                            alt="Eco Friendly Lifestyle"
                            className="rounded-2xl shadow-xl z-10 relative object-cover w-full h-[400px] md:h-[500px]"
                        />

                        {/* Decorative background blob */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full bg-green-100 rounded-2xl -z-0 hidden md:block"></div>
                    </div>

                </div>
            </section>

            {/* Section 2: Our Values (3 Columns) */}
            <section className="bg-white py-20 border-y border-stone-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-stone-800">What We Stand For</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Value 1 */}
                        <div className="text-center p-6 bg-stone-50 rounded-xl">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Globe size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-stone-800 mb-2">Planet First</h3>
                            <p className="text-stone-500">We make decisions based on environmental impact, not just profit margins.</p>
                        </div>

                        {/* Value 2 */}
                        <div className="text-center p-6 bg-stone-50 rounded-xl">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-stone-800 mb-2">Ethical Sourcing</h3>
                            <p className="text-stone-500">We work directly with artisans and farmers who are paid fair wages.</p>
                        </div>

                        {/* Value 3 */}
                        <div className="text-center p-6 bg-stone-50 rounded-xl">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Users size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-stone-800 mb-2">Community</h3>
                            <p className="text-stone-500">1% of every purchase goes toward local reforestation projects.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default OurStory;