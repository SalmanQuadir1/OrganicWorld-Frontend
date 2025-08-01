import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { createBrand } from "../../../utils/Constants";

const CreateBrand = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await axios.post(createBrand, data);
            toast.success("Brand created successfully!");
            reset();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create brand");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-3xl mx-auto bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Create Brand</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Brand Name */}
                <div>
                    <label className="block font-medium mb-1">
                        Brand Name <span className="text-red-500">*</span>
                        <span
                            className="ml-2 text-gray-400 cursor-pointer"
                            title="Enter a unique brand name"
                        >
                            ⓘ
                        </span>
                    </label>
                    <input
                        type="text"
                        {...register("name", { required: "Brand name is required" })}
                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        placeholder="e.g., Organic World"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm">{errors.name.message}</p>
                    )}
                </div>

                {/* Logo URL */}
                <div>
                    <label className="block font-medium mb-1">
                        Logo URL <span className="text-red-500">*</span>
                        <span
                            className="ml-2 text-gray-400 cursor-pointer"
                            title="Paste a URL for the brand logo"
                        >
                            ⓘ
                        </span>
                    </label>
                    <input
                        type="url"
                        {...register("logoUrl", { required: "Logo URL is required" })}
                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        placeholder="https://example.com/logo.png"
                    />
                    {errors.logoUrl && (
                        <p className="text-red-500 text-sm">{errors.logoUrl.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Brand"}
                </button>
            </form>
        </div>
    );
};

export default CreateBrand;
