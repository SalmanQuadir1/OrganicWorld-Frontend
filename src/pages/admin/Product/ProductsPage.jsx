import { FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Walkbag Flamenco Printed Grey Backpack",
        brand: "HeganWalk",
        price: 799,
        originalPrice: 2665,
        discount: 70,
        rating: 5,
        img: "/productimages/p1.png",
    },
    {
        id: 2,
        name: "Original 20W iPhone Charger + Type C to Lightning",
        brand: "Vaku",
        price: 699,
        originalPrice: 1999,
        discount: 65,
        rating: 4,
        img: "/productimages/p2.png",
    },
    {
        id: 3,
        name: "Original 20W iPhone Charger",
        brand: "Original 20W iPhone Charger",
        price: 499,
        originalPrice: 1249,
        discount: 60,
        rating: 4.5,
        img: "/productimages/p3.png",
    },
];

const ProductsPage = () => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prev) => [...prev, product]);
        alert(`${product.name} added to cart!`);
    };

    return (
        <div className="flex max-w-7xl mx-auto px-4 py-10 gap-8 h-[calc(100vh-100px)]">
            {/* Sidebar */}
            <aside className="hidden md:block w-1/4 pr-6 border-r border-gray-200 overflow-y-auto">
                <h2 className="font-bold text-2xl mb-8 text-gray-800">Filters</h2>

                {/* Category Filter */}
                <div className="mb-10">
                    <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">
                        Category
                    </h3>
                    <ul className="space-y-3 text-gray-600 text-sm">
                        {["Tableware & Dinnerware", "Traditional Watches", "Women's Necklace"].map(
                            (category, i) => (
                                <li key={i}>
                                    <label className="flex items-center gap-2 cursor-pointer hover:text-green-600 transition">
                                        <input type="checkbox" className="accent-green-500" />
                                        {category}
                                    </label>
                                </li>
                            )
                        )}
                    </ul>
                </div>

                {/* Price Filter */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">
                        Price
                    </h3>
                    <ul className="space-y-3 text-gray-600 text-sm">
                        {["Under ₹500", "₹500 - ₹1000", "Above ₹1000"].map((price, i) => (
                            <li key={i}>
                                <label className="flex items-center gap-2 cursor-pointer hover:text-green-600 transition">
                                    <input type="checkbox" className="accent-green-500" />
                                    {price}
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <main className="w-full md:w-3/4 overflow-y-auto">
                {/* Breadcrumb */}
                <nav className="text-sm text-gray-500 mb-6">
                    <Link to="/" className="hover:text-gray-800 transition">
                        Home
                    </Link>{" "}
                    /{" "}
                    <span className="text-gray-700 font-medium">
                        Products
                    </span>
                </nav>

                {/* Header */}
                <div className="flex justify-between items-center mb-8 sticky top-0 bg-white py-2 z-10">
                    <span className="text-sm text-gray-600">
                        {products.length} Products Found
                    </span>
                    <select className="border rounded-lg px-4 py-2 text-sm bg-white shadow-sm focus:ring focus:ring-green-300">
                        <option>Sort By: Relevance</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Newest First</option>
                    </select>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            to={`/product/${product.id}`} // Navigate to details page
                            className="group relative border rounded-xl overflow-hidden hover:shadow-xl transition bg-white"
                        >
                            {/* Discount Badge */}
                            <span className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold px-2 py-1 rounded">
                                -{product.discount}%
                            </span>

                            {/* Product Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Cart Icon */}
                            <button
                                className="absolute bottom-2 right-2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition"
                                onClick={(e) => {
                                    e.preventDefault(); // prevent navigation to details
                                    addToCart(product);
                                }}
                            >
                                <FaShoppingBag size={16} />
                            </button>

                            {/* Info */}
                            <div className="p-3">
                                <h3 className="text-sm font-semibold text-gray-800">
                                    {product.brand}
                                </h3>
                                <p className="text-xs text-gray-600 truncate">{product.name}</p>

                                {/* Rating */}
                                <div className="text-yellow-500 text-xs my-1">
                                    {"★".repeat(Math.floor(product.rating))}{" "}
                                    {product.rating % 1 !== 0 && "½"}
                                </div>

                                {/* Price */}
                                <div className="text-sm font-bold">
                                    ₹{product.price}{" "}
                                    <span className="line-through text-gray-400 text-xs ml-1">
                                        ₹{product.originalPrice}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default ProductsPage;
