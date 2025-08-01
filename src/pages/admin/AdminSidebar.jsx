import { useState } from "react";
import {
    FaHome,
    FaBox,
    FaThList,
    FaShoppingCart,
    FaUsers,
    FaStore,
    FaCog,
    FaChevronRight,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const accentColor = "from-green-400 to-lime-400";

const AdminSidebar = ({ sidebarOpen }) => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const location = useLocation();

    // Highlight active top-level link
    const isActive = (path) =>
        location.pathname === path
            ? `bg-gradient-to-r ${accentColor} text-gray-900 font-semibold shadow rounded-full`
            : "text-gray-300";

    // Highlight active dropdown link
    const isDropdownActive = (path) =>
        location.pathname === path
            ? "bg-gradient-to-r from-green-500 to-lime-500 text-gray-900 font-semibold rounded"
            : "text-gray-300";

    // Closes dropdown on any link click
    const closeDropdown = () => setOpenDropdown(null);

    const dropdownWidth = "w-44";

    return (
        <div
            className={`fixed inset-y-0 left-0 bg-gray-950 text-white border-r border-gray-900 shadow-2xl transition-all duration-300 z-50 ${sidebarOpen ? "w-64" : "w-20"} font-sans`}
            style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
        >
            <div className="flex items-center justify-center p-4 border-b border-gray-800">
                <img src="/orgwld.png" alt="logoimg" className="w-28" />
            </div>

            <nav className="mt-6 space-y-1">
                {/* Overview */}
                <Link
                    to="/admin/dashboard"
                    className={`flex items-center justify-between px-4 py-2 hover:bg-gray-800 transition-colors rounded-full text-sm font-medium ${isActive("/admin/dashboard")}`}
                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    onClick={closeDropdown}
                >
                    <div className="flex items-center gap-3">
                        <FaHome /> {sidebarOpen && "Overview"}
                    </div>
                </Link>

                {/* Products Dropdown */}
                <div className="relative">
                    <button
                        onClick={() =>
                            setOpenDropdown(openDropdown === "products" ? null : "products")
                        }
                        className="flex items-center justify-between px-4 py-2 hover:bg-gray-800 w-full transition-colors rounded-full text-sm font-medium"
                        style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    >
                        <div className="flex items-center gap-3">
                            <FaBox /> {sidebarOpen && "Products"}
                        </div>
                        {sidebarOpen && (
                            <FaChevronRight
                                className={`transition-transform ${openDropdown === "products" ? "rotate-90 text-green-400" : ""
                                    }`}
                            />
                        )}
                    </button>
                    {openDropdown === "products" && sidebarOpen && (
                        <div
                            className={`${dropdownWidth} absolute top-0 left-full ml-2 bg-gray-900/95 rounded-xl shadow border border-gray-800 py-1 z-50`}
                        >
                            <Link
                                to="/admin/products/create"
                                className={`block px-4 py-2 text-xs font-medium hover:text-green-400 hover:bg-gray-800 rounded transition ${isDropdownActive("/admin/products/create")}`}
                                onClick={closeDropdown}
                                style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                            >
                                Create Product
                            </Link>
                            <Link
                                to="/admin/products"
                                className={`block px-4 py-2 text-xs font-medium hover:text-green-400 hover:bg-gray-800 rounded transition ${isDropdownActive("/admin/products")}`}
                                onClick={closeDropdown}
                                style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                            >
                                View Products
                            </Link>
                            <Link
                                to="/admin/product-variants"
                                className={`block px-4 py-2 text-xs font-medium hover:text-green-400 hover:bg-gray-800 rounded transition ${isDropdownActive("/admin/product-variants")}`}
                                onClick={closeDropdown}
                                style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                            >
                                Product Variants
                            </Link>
                        </div>
                    )}
                </div>

                {/* Categories Dropdown */}
                <div className="relative">
                    <button
                        onClick={() =>
                            setOpenDropdown(
                                openDropdown === "categories" ? null : "categories"
                            )
                        }
                        className="flex items-center justify-between px-4 py-2 hover:bg-gray-800 w-full transition-colors rounded-full text-sm font-medium"
                        style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    >
                        <div className="flex items-center gap-3">
                            <FaThList /> {sidebarOpen && "Categories"}
                        </div>
                        {sidebarOpen && (
                            <FaChevronRight
                                className={`transition-transform ${openDropdown === "categories" ? "rotate-90 text-green-400" : ""
                                    }`}
                            />
                        )}
                    </button>
                    {openDropdown === "categories" && sidebarOpen && (
                        <div
                            className={`${dropdownWidth} absolute top-0 left-full ml-2 bg-gray-900/95 rounded-xl shadow border border-gray-800 py-1 z-50`}
                        >
                            {[
                                { to: "/admin/category/create", label: "Create Category" },
                                { to: "/admin/categories", label: "View Categories" },
                                { to: "/admin/subcategory/create", label: "Create SubCategory" },
                                { to: "/admin/subcategory", label: "View SubCategories" },
                                { to: "/admin/brands", label: "Manage Brands" },
                            ].map((item) => (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`block px-4 py-2 text-xs font-medium hover:text-green-400 hover:bg-gray-800 rounded transition ${isDropdownActive(item.to)}`}
                                    onClick={closeDropdown}
                                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sellers */}
                <Link
                    to="/admin/sellers"
                    className={`flex items-center justify-between px-4 py-2 hover:bg-gray-800 transition-colors rounded-full text-sm font-medium ${isActive("/admin/sellers")}`}
                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    onClick={closeDropdown}
                >
                    <div className="flex items-center gap-3">
                        <FaStore /> {sidebarOpen && "Sellers"}
                    </div>
                </Link>

                {/* Orders */}
                <Link
                    to="/admin/orders"
                    className={`flex items-center justify-between px-4 py-2 hover:bg-gray-800 transition-colors rounded-full text-sm font-medium ${isActive("/admin/orders")}`}
                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    onClick={closeDropdown}
                >
                    <div className="flex items-center gap-3">
                        <FaShoppingCart /> {sidebarOpen && "Orders"}
                    </div>
                </Link>

                {/* Customers */}
                <Link
                    to="/admin/customers"
                    className={`flex items-center justify-between px-4 py-2 hover:bg-gray-800 transition-colors rounded-full text-sm font-medium ${isActive("/admin/customers")}`}
                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    onClick={closeDropdown}
                >
                    <div className="flex items-center gap-3">
                        <FaUsers /> {sidebarOpen && "Customers"}
                    </div>
                </Link>

                {/* Settings */}
                <Link
                    to="/admin/settings"
                    className={`flex items-center justify-between px-4 py-2 hover:bg-gray-800 transition-colors rounded-full text-sm font-medium ${isActive("/admin/settings")}`}
                    style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
                    onClick={closeDropdown}
                >
                    <div className="flex items-center gap-3">
                        <FaCog /> {sidebarOpen && "Settings"}
                    </div>
                </Link>
            </nav>
        </div>
    );
};

export default AdminSidebar;
