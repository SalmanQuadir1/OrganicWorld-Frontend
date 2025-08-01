const ProductCard = ({ product }) => {
    return (
        <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-3">
            <img
                src={product.image}
                alt={product.name}
                className="rounded-lg mb-2 w-full h-48 object-cover"
            />
            <h3 className="font-semibold text-gray-800">{product.name}</h3>
            <p className="text-red-500 font-bold text-lg">₹{product.price}</p>
            <p className="text-xs text-gray-500">{product.tagline}</p>
            <span className="text-green-500 text-xs">Free Shipping</span>
        </div>
    );
};

export default ProductCard;
