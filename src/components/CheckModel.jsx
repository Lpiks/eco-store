import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

const CheckModel = ({ isOpen, onClose, product, quantity = 1 }) => { // <--- Added quantity prop
  if (!isOpen) return null;

  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    wilaya: ''
  });

  // Calculate total price based on quantity
  const totalPrice = parseInt(product.price) * quantity;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // REPLACE with your WhatsApp number
    const phoneNumber = "213555123456";

    // Create a detailed message with Quantity and Total
    const message = `
*New Order Request*
------------------
*Product:* ${product.name}
*Quantity:* ${quantity}
*Price per Unit:* ${product.price} DA
*TOTAL:* ${totalPrice} DA
------------------
*Customer Info:*
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Address:* ${formData.address}, ${formData.wilaya}
    `.trim();

    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Close modal
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">

        {/* Modal Header */}
        <div className="bg-stone-50 px-6 py-4 border-b border-stone-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-stone-800">Complete Your Order</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {/* Mini Product Summary */}
          <div className="mb-6 flex items-center gap-4 bg-green-50 p-3 rounded-lg border border-green-100">
            <img src={product.image} alt="mini" className="w-16 h-16 object-cover rounded-md" />
            <div>
              <p className="font-bold text-stone-800 text-sm">{product.name}</p>
              <div className="flex gap-3 text-xs text-stone-500 mt-1">
                <span>Qty: {quantity}</span>
                <span>Unit: {product.price} DA</span>
              </div>
              <p className="text-green-600 font-bold mt-1">Total: {totalPrice} DA</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
              <input
                type="text" name="name" required
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none transition-all"
                placeholder="Ex: Mohamed Amine"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
              <input
                type="tel" name="phone" required
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none transition-all"
                placeholder="Ex: 0550 12 34 56"
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Wilaya</label>
                <input
                  type="text" name="wilaya" required
                  className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none transition-all"
                  placeholder="Ex: Algiers"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Address</label>
                <input
                  type="text" name="address" required
                  className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-green-500 outline-none transition-all"
                  placeholder="City / Street"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 mt-4 transition-all"
            >
              <Send size={18} />
              Confirm & Order ({totalPrice} DA)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckModel;