import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would usually send data to a Backend API (Node.js/Stripe)

        // For now, we simulate a success
        setIsSuccess(true);
        clearCart();

        // Redirect home after 3 seconds
        setTimeout(() => {
            navigate('/');
        }, 4000);
    };

    if (cartItems.length === 0 && !isSuccess) {
        return (
            <div className="min-h-screen bg-stone-50">
                <Navbar />
                <div className="pt-40 text-center">
                    <h2 className="text-2xl font-bold text-stone-800">Your cart is empty</h2>
                    <Link to="/products" className="text-green-600 mt-4 inline-block underline">Go shopping</Link>
                </div>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center text-center px-4">
                <div className="bg-white p-10 rounded-3xl shadow-lg max-w-lg w-full animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-bold text-stone-800 mb-4">Order Placed!</h2>
                    <p className="text-stone-600 mb-8">
                        Thank you for your purchase. We have received your order and will contact you shortly for confirmation.
                    </p>
                    <button onClick={() => navigate('/')} className="w-full bg-stone-900 text-white py-3 rounded-xl font-bold">
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50 font-sans">
            <Navbar />

            <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-stone-800 mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Left: Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="text-xl font-bold text-stone-800 mb-6">Shipping Details</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">First Name</label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Last Name</label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                                <input required type="tel" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" placeholder="0550..." />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Address</label>
                                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Wilaya</label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Commune</label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none" />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg mt-4 transition-all shadow-lg shadow-green-200">
                                Confirm Order ({cartTotal} DA)
                            </button>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="bg-stone-100 p-8 rounded-2xl h-fit">
                        <h2 className="text-xl font-bold text-stone-800 mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-white rounded-md overflow-hidden">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-stone-800">{item.name}</p>
                                            <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span className="font-medium text-stone-800">{parseInt(item.price) * item.quantity} DA</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                            <span className="font-bold text-lg text-stone-800">Total</span>
                            <span className="font-bold text-2xl text-green-600">{cartTotal} DA</span>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Checkout;