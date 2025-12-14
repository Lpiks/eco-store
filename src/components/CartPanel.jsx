import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // <--- 1. Import Hook

const CartPanel = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate(); // <--- 2. Initialize Hook

    if (!isCartOpen) return null;

    // 3. New checkout Logic
    const handleCheckout = () => {
        setIsCartOpen(false); // Close the side panel
        navigate('/checkout'); // Go to the checkout page
    };

    return (
        <div className="fixed inset-0 z-[60] flex justify-end">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            ></div>

            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

                <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                    <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                        <ShoppingBag size={20} /> Your Cart
                    </h2>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-stone-200 rounded-full transition">
                        <X size={24} className="text-stone-500" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-stone-400 mt-20">
                            <p>Your cart is empty.</p>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="mt-4 text-green-600 font-bold hover:underline"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center">
                                <div className="w-20 h-20 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-stone-800 text-sm line-clamp-1">{item.name}</h4>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="font-semibold text-green-600">{item.price} DA</span>
                                        <span className="text-xs bg-stone-100 px-2 py-1 rounded text-stone-600">Qty: {item.quantity}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-stone-400 hover:text-red-500 transition"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-stone-100 bg-stone-50">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-stone-600 font-medium">Subtotal</span>
                            <span className="text-2xl font-bold text-stone-900">{cartTotal} DA</span>
                        </div>
                        {/* 4. Button calls the new function */}
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-200 transition-all hover:-translate-y-1"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPanel;