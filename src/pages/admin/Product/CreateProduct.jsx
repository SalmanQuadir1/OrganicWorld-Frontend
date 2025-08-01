import { useState } from "react";

const CreateProduct = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        status: "ACTIVE",
        price: "",
        categoryName: "",
        images: [""],
        variants: [
            {
                variantName: "",
                variantValue: "",
                stockQuantity: 0,
                priceAdjustment: 0,
            },
        ],
        averageRating: 0,
    });

    /** Handle General Input Change */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    /** Handle Images */
    const handleImageChange = (index, value) => {
        const updated = [...formData.images];
        updated[index] = value;
        setFormData({ ...formData, images: updated });
    };
    const addImageField = () =>
        setFormData({ ...formData, images: [...formData.images, ""] });

    /** Handle Variants */
    const handleVariantChange = (index, field, value) => {
        const updated = [...formData.variants];
        updated[index][field] = value;
        setFormData({ ...formData, variants: updated });
    };
    const addVariant = () =>
        setFormData({
            ...formData,
            variants: [
                ...formData.variants,
                { variantName: "", variantValue: "", stockQuantity: 0, priceAdjustment: 0 },
            ],
        });
    const removeVariant = (index) => {
        const updated = formData.variants.filter((_, i) => i !== index);
        setFormData({ ...formData, variants: updated });
    };

    /** Submit */
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submit Product:", formData);
        // TODO: Send POST to backend API
    };

    return (
        <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-xl">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Create Product</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium mb-1">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400"
                        required
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400"
                    ></textarea>
                </div>

                {/* Status */}
                <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400"
                    >
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                    </select>
                </div>

                {/* Price */}
                <div>
                    <label className="block text-sm font-medium mb-1">Base Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium mb-1">Category Name</label>
                    <input
                        type="text"
                        name="categoryName"
                        value={formData.categoryName}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400"
                    />
                </div>

                {/* Images */}
                <div>
                    <label className="block text-sm font-medium mb-2">Images (URLs)</label>
                    {formData.images.map((img, i) => (
                        <input
                            key={i}
                            type="text"
                            value={img}
                            onChange={(e) => handleImageChange(i, e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 mb-2"
                            placeholder="Enter Image URL"
                        />
                    ))}
                    <button
                        type="button"
                        onClick={addImageField}
                        className="text-sm text-blue-600 mt-2"
                    >
                        + Add Another Image
                    </button>
                </div>

                {/* Variants */}
                <div>
                    <label className="block text-sm font-medium mb-2">Product Variants</label>
                    {formData.variants.map((variant, i) => (
                        <div key={i} className="grid grid-cols-4 gap-3 mb-3 items-center">
                            <input
                                type="text"
                                placeholder="Variant Name (e.g. Size)"
                                value={variant.variantName}
                                onChange={(e) =>
                                    handleVariantChange(i, "variantName", e.target.value)
                                }
                                className="border rounded px-3 py-2"
                            />
                            <input
                                type="text"
                                placeholder="Variant Value (e.g. Large)"
                                value={variant.variantValue}
                                onChange={(e) =>
                                    handleVariantChange(i, "variantValue", e.target.value)
                                }
                                className="border rounded px-3 py-2"
                            />
                            <input
                                type="number"
                                placeholder="Stock"
                                value={variant.stockQuantity}
                                onChange={(e) =>
                                    handleVariantChange(i, "stockQuantity", e.target.value)
                                }
                                className="border rounded px-3 py-2"
                            />
                            <input
                                type="number"
                                placeholder="Price Adj."
                                value={variant.priceAdjustment}
                                onChange={(e) =>
                                    handleVariantChange(i, "priceAdjustment", e.target.value)
                                }
                                className="border rounded px-3 py-2"
                            />
                            <button
                                type="button"
                                onClick={() => removeVariant(i)}
                                className="text-red-500 text-xs ml-2"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addVariant}
                        className="text-sm text-blue-600 mt-2"
                    >
                        + Add Another Variant
                    </button>
                </div>

                {/* Average Rating */}
                <div>
                    <label className="block text-sm font-medium mb-1">Average Rating</label>
                    <input
                        type="number"
                        step="0.1"
                        name="averageRating"
                        value={formData.averageRating}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
                >
                    Save Product
                </button>
            </form>
        </div>
    );
};

export default CreateProduct;
