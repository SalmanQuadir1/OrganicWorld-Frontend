import React, { useState, useEffect } from "react";
import axios from "axios";

const AddInventory = () => {
    const [variants, setVariants] = useState([]);
    const [inventory, setInventory] = useState({
        variantId: "",
        price: "",
        quantityAvailable: "",
        sku: ""
    });

    // Fetch available variants (global product catalog)
    useEffect(() => {
        axios.get("/api/product-variants").then((res) => setVariants(res.data));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInventory({ ...inventory, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("/api/inventory", inventory);
            alert("Inventory added!");
        } catch (err) {
            alert("Error adding inventory");
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Add Inventory (Seller)</h2>

            <form onSubmit={handleSubmit}>
                {/* Variant Selector */}
                <div className="mb-3">
                    <label className="block font-semibold">Select Variant</label>
                    <select
                        name="variantId"
                        value={inventory.variantId}
                        onChange={handleChange}
                        className="border rounded w-full p-2"
                        required
                    >
                        <option value="">Choose...</option>
                        {variants.map((v) => (
                            <option key={v.variantId} value={v.variantId}>
                                {v.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Price */}
                <div className="mb-3">
                    <label className="block font-semibold">Price</label>
                    <input
                        name="price"
                        type="number"
                        value={inventory.price}
                        onChange={handleChange}
                        className="border rounded w-full p-2"
                        required
                    />
                </div>

                {/* Stock */}
                <div className="mb-3">
                    <label className="block font-semibold">Stock</label>
                    <input
                        name="quantityAvailable"
                        type="number"
                        value={inventory.quantityAvailable}
                        onChange={handleChange}
                        className="border rounded w-full p-2"
                        required
                    />
                </div>

                {/* SKU */}
                <div className="mb-3">
                    <label className="block font-semibold">Seller SKU</label>
                    <input
                        name="sku"
                        value={inventory.sku}
                        onChange={handleChange}
                        className="border rounded w-full p-2"
                    />
                </div>

                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                    Save Inventory
                </button>
            </form>
        </div>
    );
};

export default AddInventory;
