import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../../redux/slice/categorySlice";
import { createSubCategory } from "../../../redux/slice/subCategorySlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const CreateSubCategory = () => {
    const dispatch = useDispatch();
    const { list: categories } = useSelector((state) => state.categories);
    const { loading } = useSelector((state) => state.subcategories);

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Fetch categories for dropdown
    useEffect(() => {
        dispatch(fetchCategories({ page: 0, size: 100, search: "" }));
    }, [dispatch]);

    const onSubmit = async (data) => {
        try {
            await dispatch(createSubCategory({
                name: data.name,
                description: data.description,
                categoryId: data.categoryId
            })).unwrap();

            toast.success("SubCategory created successfully!");
            reset();
        } catch (err) {
            toast.error(err || "Failed to create subcategory");
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-lg shadow-lg">
                <h2 className="text-lg font-bold text-gray-600">Create SubCategory</h2>
                <nav className="text-sm text-gray-500">
                    <ol className="flex space-x-2">
                        <li>
                            <Link to="/admin/dashboard" className="hover:underline">
                                Home
                            </Link>
                        </li>
                        <li>/</li>
                        <li>
                            <Link to="/admin/category" className="hover:underline">
                                Categories
                            </Link>
                        </li>
                        <li>/</li>
                        <li className="text-gray-700 font-medium">Create SubCategory</li>
                    </ol>
                </nav>
            </div>
            <div className="p-6 max-w-screen mx-auto bg-white rounded-lg shadow-lg">
                {/* <h2 className="text-2xl font-bold mb-4">Create SubCategory</h2> */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* SubCategory Name */}
                    <div>
                        <label className="block font-medium mb-1">SubCategory Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            {...register("name", { required: "Name is required" })}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                            placeholder="e.g., Smartphones"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium mb-1">Description <span className="text-red-500">*</span></label>
                        <textarea
                            {...register("description", { required: "Description is required" })}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                            rows={3}
                            placeholder="Describe this subcategory"
                        />
                        {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
                    </div>

                    {/* Category Dropdown */}
                    <div>
                        <label className="block font-medium mb-1">Select Category <span className="text-red-500">*</span></label>
                        <select
                            {...register("categoryId", { required: "Category is required" })}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                        >
                            <option value="">-- Select Category --</option>
                            {categories.map((cat) => (
                                <option key={cat.categoryId} value={cat.categoryId}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.categoryId && <p className="text-red-500 text-sm">{errors.categoryId.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create SubCategory"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateSubCategory;
