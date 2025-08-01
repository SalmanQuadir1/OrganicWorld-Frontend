import { useState } from "react";
import { FaShoppingBag, FaChevronDown, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductDetails = () => {
    const [activeImage, setActiveImage] = useState(0);
    const [showDetails, setShowDetails] = useState(false);
    const [showShipping, setShowShipping] = useState(false);

    const product = {
        name: "Vanilla Instant Coffee 60G",
        brand: "Evora GREENS",
        price: 149,
        originalPrice: 189,
        discount: 21,
        rating: 4.5,
        images: [
            "/productimages/p1.png",
            "/productimages/p2.png",
            "/productimages/p3.png",
            "/dryfruit.jpg",
        ],
        description:
            "Imagine starting your day with a cup of coffee infused with ancient Indian herbs like Ashwagandha, known for its immunity-boosting benefits. Our Vanilla Instant Coffee blends rich vanilla with premium coffee beans for a perfect start to your day.",
    };

    const relatedProducts = [
        {
            id: 2,
            name: "Nachos Instant Coffee 60G",
            price: 149,
            originalPrice: 189,
            discount: 21,
            image: "/productimages/p1.png",
        },
        {
            id: 3,
            name: "Irish Cream Instant Coffee 60G",
            price: 149,
            originalPrice: 189,
            discount: 21,
            image: "/productimages/p2.png",
        },
        {
            id: 4,
            name: "Classic Instant Coffee 50G",
            price: 99,
            originalPrice: 149,
            discount: 33,
            image: "/productimages/p3.png",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            {/* Breadcrumb */}
            <div className="text-sm text-gray-400 mb-6 mt-5">
                <Link to="/" className="hover:text-gray-700 transition">
                    Home
                </Link>{" "}
                /{" "}
                <Link to="/products" className="hover:text-gray-700 transition">
                    Products
                </Link>{" "}
                / <span className="text-gray-600">{product.name}</span>
            </div>

            {/* Main Section */}
            <div className="flex flex-col lg:flex-row gap-10">
                {/* Left - Image Gallery */}
                <div className="flex-1">
                    <div className="relative rounded-xl overflow-hidden border shadow-sm">
                        <img
                            src={product.images[activeImage]}
                            alt={product.name}
                            className="w-full h-[400px] object-cover"
                        />
                        <span className="absolute top-3 left-3 bg-yellow-400 text-xs font-bold px-3 py-1 rounded">
                            {product.discount}% OFF
                        </span>
                    </div>
                    {/* Thumbnails */}
                    <div className="flex gap-3 mt-4">
                        {product.images.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={`Thumbnail ${i + 1}`}
                                onClick={() => setActiveImage(i)}
                                className={`h-16 w-16 object-cover rounded-lg cursor-pointer border-2 transition ${activeImage === i
                                        ? "border-green-500 scale-105"
                                        : "border-gray-200 hover:border-green-400"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right - Product Info */}
                <div className="flex-1 lg:sticky lg:top-20 space-y-5">
                    <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
                    <p className="text-gray-500 text-sm">
                        by <span className="font-semibold">{product.brand}</span>
                    </p>

                    {/* Rating */}
                    <div className="flex items-center text-yellow-400 space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                className={i < Math.floor(product.rating) ? "" : "text-gray-300"}
                            />
                        ))}
                        <span className="text-gray-500 text-xs ml-2">{product.rating} / 5</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center space-x-3">
                        <span className="text-3xl font-bold text-green-600">₹{product.price}</span>
                        <span className="line-through text-gray-400">₹{product.originalPrice}</span>
                    </div>

                    {/* Add to Cart */}
                    <button className="bg-black hover:bg-gray-800 text-white py-3 w-full rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl">
                        <FaShoppingBag /> Add to Cart
                    </button>

                    {/* Delivery Check */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-2">
                            Check Delivery Date
                        </h3>
                        <input
                            type="text"
                            placeholder="Enter Pincode"
                            className="border px-4 py-2 rounded-lg w-full focus:ring-2 focus:ring-green-400 focus:outline-none"
                        />
                    </div>

                    {/* Accordions */}
                    <div className="border-t divide-y rounded-xl overflow-hidden">
                        {/* Details */}
                        <button
                            className="flex justify-between w-full py-4 text-sm font-medium hover:bg-gray-50 px-2"
                            onClick={() => setShowDetails(!showDetails)}
                        >
                            Product Details
                            <FaChevronDown
                                className={`transition-transform duration-300 ${showDetails ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                        {showDetails && (
                            <p className="text-gray-600 px-2 pb-4 text-sm">{product.description}</p>
                        )}

                        {/* Shipping */}
                        <button
                            className="flex justify-between w-full py-4 text-sm font-medium hover:bg-gray-50 px-2"
                            onClick={() => setShowShipping(!showShipping)}
                        >
                            Shipping & Returns
                            <FaChevronDown
                                className={`transition-transform duration-300 ${showShipping ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                        {showShipping && (
                            <p className="text-gray-600 px-2 pb-4 text-sm">
                                Free shipping on orders above ₹500. Easy returns within 7 days.
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Products */}
            <section className="mt-16">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Related Products</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {relatedProducts.map((item) => (
                        <div
                            key={item.id}
                            className="border rounded-xl hover:shadow-lg transition group overflow-hidden"
                        >
                            <div className="relative">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-2 left-2 bg-yellow-300 text-black text-xs px-2 py-1 rounded">
                                    -{item.discount}%
                                </span>
                            </div>
                            <div className="p-3">
                                <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                                <div className="text-sm font-bold">
                                    ₹{item.price}{" "}
                                    <span className="line-through text-gray-400 text-xs">
                                        ₹{item.originalPrice}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Reviews */}
            <section className="mt-12">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Customer Reviews</h2>
                <p className="text-gray-500 text-sm">There are no reviews yet.</p>
            </section>
        </div>
    );
};

export default ProductDetails;
