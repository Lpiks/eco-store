import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "Do you ship to all 58 Wilayas?",
        answer: "Yes! We partner with Yalidine and ZR Express to deliver to all 58 wilayas in Algeria. Delivery typically takes 2-4 days depending on your location."
    },
    {
        question: "Is the packaging really plastic-free?",
        answer: "Absolutely. We use recycled cardboard boxes, paper tape, and honeycomb paper for protection. Zero plastic is used in our shipping process."
    },
    {
        question: "Can I return a product if I don't like it?",
        answer: "We offer a 7-day return policy for unused items in their original packaging. However, for hygiene reasons, products like toothbrushes and solid shampoos cannot be returned once opened."
    },
    {
        question: "Where are your products made?",
        answer: "We prioritize Algerian craftsmanship. Our soaps, loofahs, and bags are made locally. Specialized items like bamboo toothbrushes are ethically sourced from certified sustainable partners."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <div className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-stone-800 mb-4 text-center">Frequently Asked Questions</h1>
                <p className="text-stone-500 text-center mb-12">Everything you need to know about our products and shipping.</p>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <button
                                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-bold text-stone-800">{faq.question}</span>
                                {openIndex === index ? <Minus size={20} className="text-green-600" /> : <Plus size={20} className="text-stone-400" />}
                            </button>

                            {/* Animation wrapper */}
                            <div
                                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <p className="text-stone-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default FAQ;