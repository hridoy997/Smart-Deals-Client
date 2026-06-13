import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import { NavLink } from 'react-router';
import Logo from '../../Shared/Logo/Logo';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">
                    {/* Brand Section */}
                    <div>
                        {/* Logo and Description */}
                        <Logo
                            as="h1"
                            className="text-xl font-bold text-white mb-3"
                        />
                        <p className="text-sm text-slate-300">
                            Your trusted marketplace for authentic local products. Discover the best deals from across Bangladesh.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><NavLink to="/all-products" className="text-slate-300 hover:text-white transition">All Products</NavLink></li>
                            <li><NavLink to="/dashboard" className="text-slate-300 hover:text-white transition">Dashboard</NavLink></li>
                            <li><NavLink to="/login" className="text-slate-300 hover:text-white transition">Login</NavLink></li>
                            <li><NavLink to="/register" className="text-slate-300 hover:text-white transition">Register</NavLink></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Categories</h4>
                        <ul className="space-y-2 text-sm">
                            <li><NavLink to="/category/electronics" className="text-slate-300 hover:text-white transition">Electronics</NavLink></li>
                            <li><NavLink to="/category/fashion" className="text-slate-300 hover:text-white transition">Fashion</NavLink></li>
                            <li><NavLink to="/category/home-living" className="text-slate-300 hover:text-white transition">Home & Living</NavLink></li>
                            <li><NavLink to="/category/groceries" className="text-slate-300 hover:text-white transition">Groceries</NavLink></li>
                        </ul>
                    </div>

                    {/* Contact & Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact & Support</h4>
                        <div className="space-y-3 text-sm">
                            <p className="text-slate-300">
                                <span className="text-blue-400">📧</span> support@smartdeals.com
                            </p>
                            <p className="text-slate-300">
                                <span className="text-blue-400">📱</span> +880 123 456 789
                            </p>
                            <p className="text-slate-300">
                                <span className="text-blue-400">📍</span> 123 Commerce Street, <br /> Dhaka, Bangladesh
                            </p>
                        </div>
                    </div>
                    {/* Social Links */}
                    <div >
                        <h4 className="text-white font-semibold mb-4">Social Links</h4>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <NavLink href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
                                <FaTwitter size={20} />
                            </NavLink>
                            <NavLink href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
                                <FaFacebook size={20} />
                            </NavLink>
                            <NavLink href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
                                <FaInstagram size={20} />
                            </NavLink>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center">
                    {/* Copyright */}
                    <p className="text-slate-400 text-sm">
                        © 2025 SmartDeals. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;