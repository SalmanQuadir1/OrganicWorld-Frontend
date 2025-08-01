import { FaSearch, FaUser, FaShoppingCart, FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const [showDropdown, setShowDropdown] = useState(false);

    const categories = [
        "Men's Fashion",
        "Women's Fashion",
        "Kids Fashion",
        "Fashion Accessories",
        "Food & Beverage",
        "Beauty & Personal Care",
        "Home & Kitchen",
        "Babycare & Toys",
        "Health & Wellness",
        "Electronics",
        "Auto Accessories",
    ];

    return (
        <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center relative">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2">
                    <img
                        src="/orgwld.png"
                        alt="Organic World Logo"
                        className="h-12 md:h-14 w-20 object-contain"
                    />
                </Link>

                {/* Menu */}
                <ul className="hidden md:flex space-x-6 text-gray-300 relative">
                    <li className="hover:text-white cursor-pointer transition-colors">
                        Lightning Deals ⚡
                    </li>

                    {/* Dropdown with Arrow */}
                    <li
                        className="hover:text-white cursor-pointer flex items-center space-x-1 relative"
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}
                    >
                        <span>Explore Categories</span>
                        <FaChevronDown
                            className={`transition-transform duration-300 ${showDropdown ? "rotate-180" : "rotate-0"
                                }`}
                        />

                        {/* Dropdown Menu */}
                        {showDropdown && (
                            <div
                                className="absolute top-full mt-2 w-72 bg-white text-black rounded-xl shadow-xl p-5 z-[60]"
                            >
                                <h3 className="font-bold text-lg mb-3 text-gray-800 border-b pb-2">
                                    All Categories
                                </h3>
                                <ul className="space-y-2">
                                    {categories.map((cat, index) => (
                                        <li
                                            key={index}
                                            className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
                                        >
                                            <span className="group-hover:text-green-600 font-medium transition">
                                                {cat}
                                            </span>
                                            <span className="text-gray-400 group-hover:text-green-600 transition">
                                                ›
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </li>

                    <li className="hover:text-white cursor-pointer transition-colors">
                        <Link to="/products">Products</Link>
                    </li>
                    <li className="hover:text-white cursor-pointer transition-colors">
                        Bestsellers
                    </li>
                </ul>

                {/* Icons */}
                <div className="flex space-x-4 text-gray-300">
                    <FaSearch className="cursor-pointer hover:text-white transition" />
                    <Link to="/login"><FaUser className="cursor-pointer hover:text-white transition" /></Link>
                    <FaShoppingCart className="cursor-pointer hover:text-white transition" />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
