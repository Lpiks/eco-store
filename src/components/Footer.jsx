import React from 'react';
import { Leaf, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link
import { footerLinks } from '../constants';

const Footer = () => {
    return (
        <footer className="bg-stone-900 text-stone-300 py-12 border-t border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="col-span-1 lg:col-span-1">
                        <Link
                            to="/"
                            onClick={() => window.scrollTo(0, 0)}
                            className="flex items-center gap-2 mb-4 text-white cursor-pointer"
                        >
                            <div className="bg-green-600 p-1.5 rounded-lg">
                                <Leaf size={20} fill="currentColor" />
                            </div>
                            <h1 className="text-xl font-bold tracking-tight">ECO STORE</h1>
                        </Link>
                        <p className="text-sm text-stone-400 mb-4 leading-relaxed">
                            Your destination for sustainable, organic, and plastic-free products. Small changes make a big difference.
                        </p>
                    </div>


                    {/* Links Columns */}
                    {footerLinks.map((section, index) => (
                        <div key={index}>
                            <h3 className="text-white font-semibold mb-4">{section.title}</h3>
                            <ul className="space-y-2 text-sm">
                                {section.links.map((item, linkIndex) => (
                                    <li key={linkIndex}>
                                        {/* FIX IS HERE: We access item.link and item.name */}
                                        <Link
                                            to={item.link}
                                            className="hover:text-green-500 transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-stone-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-stone-500">
                        © {new Date().getFullYear()} Abdelhadi | Hammaz. All rights reserved.
                    </p>

                    <div className="flex space-x-6">
                        <a href="#" className="text-stone-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-stone-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="text-stone-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;