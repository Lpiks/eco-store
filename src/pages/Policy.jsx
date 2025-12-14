import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const Policy = () => {
    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-stone-800 mb-12 text-center">Shipping & Returns Policy</h1>

                <div className="grid gap-8">

                    {/* Shipping Section */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                <Truck size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-stone-800">Shipping Information</h2>
                        </div>
                        <div className="prose text-stone-600">
                            <p className="mb-4">
                                We deliver to all 58 Wilayas across Algeria via our partners Yalidine Express and ZR Express.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li><strong>Algiers & Environs:</strong> 1-2 Business Days (400 DA)</li>
                                <li><strong>North/Coastal Wilayas:</strong> 2-3 Business Days (600 DA)</li>
                                <li><strong>South/Interior Wilayas:</strong> 3-5 Business Days (900 DA)</li>
                            </ul>
                            <p className="text-sm bg-stone-50 p-3 rounded border border-stone-200">
                                <strong>Note:</strong> Orders placed before 12:00 PM are dispatched the same day.
                            </p>
                        </div>
                    </div>

                    {/* Returns Section */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                <RotateCcw size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-stone-800">Return Policy</h2>
                        </div>
                        <div className="prose text-stone-600">
                            <p className="mb-4">
                                We want you to love your eco-friendly purchase. If you are not satisfied, you can return your items within <strong>7 days</strong> of delivery.
                            </p>
                            <p className="mb-4 font-semibold text-stone-800">
                                Eligibility for Returns:
                            </p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Items must be unused and in original packaging.</li>
                                <li>For hygiene reasons, <strong>toothbrushes, loofahs, and solid soaps cannot be returned</strong> once the seal is broken.</li>
                                <li>Return shipping costs are the responsibility of the customer, unless the item arrived damaged.</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Policy;