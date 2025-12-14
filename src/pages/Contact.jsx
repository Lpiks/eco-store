import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
    };

    return (
        <div className="min-h-screen bg-stone-50 font-sans">
            <Navbar />

            {/* Header */}
            <div className="bg-stone-900 text-white pt-32 pb-20 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
                <p className="text-xl text-stone-300 max-w-2xl mx-auto">
                    Have a question about our products or your order? We're here to help.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Column: Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold text-stone-800 mb-8">Contact Information</h2>
                        <p className="text-stone-600 mb-12 leading-relaxed">
                            Fill out the form and our team will get back to you within 24 hours.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-green-100 p-3 rounded-lg text-green-600">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-800">Email Us</h3>
                                    <p className="text-stone-600">hello@ecostore.com</p>
                                    <p className="text-stone-600">support@ecostore.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-green-100 p-3 rounded-lg text-green-600">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-800">Call Us</h3>
                                    <p className="text-stone-600">+213 555 123 456</p>
                                    <p className="text-stone-500 text-sm">Mon-Fri from 8am to 5pm</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-green-100 p-3 rounded-lg text-green-600">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-800">Visit Us</h3>
                                    <p className="text-stone-600">123 Green Street, Eco Valley</p>
                                    <p className="text-stone-600">Algiers, Algeria</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: The Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="John" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="Doe" required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="john@example.com" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="How can we help you?" required></textarea>
                            </div>

                            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all">
                                <Send size={20} />
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Contact;