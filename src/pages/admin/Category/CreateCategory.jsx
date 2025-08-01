import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createCategory } from "../../../redux/slice/categorySlice";
import { Link } from "react-router-dom";

const CreateCategory = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.categories);

    const onSubmit = async (data) => {
        try {
            const result = await dispatch(createCategory(data)).unwrap();

            toast.success("Category created successfully!");
            reset();
        } catch (err) {
            toast.error(err || "Failed to create category");
        }
    };

    return (
        <div class="p-6">
            <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-lg shadow-lg">
                <h2 className="text-lg font-bold text-gray-600">Create Category</h2>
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
                        <li className="text-gray-700 font-medium">Create Category</li>
                    </ol>
                </nav>
            </div>
            <div className="p-6 max-w-screen mx-auto bg-white rounded-lg shadow-lg">
                {/* <h2 className="text-2xl font-bold mb-4">Create Category</h2> */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Category Name */}
                    <div>
                        <label className="block font-medium mb-1">
                            Category Name <span className="text-red-500">*</span>
                            <span
                                className="ml-2 text-gray-400 cursor-pointer"
                                title="Enter a unique category name"
                            >
                                ⓘ
                            </span>
                        </label>
                        <input
                            type="text"
                            {...register("name", { required: "Category name is required" })}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                            placeholder="e.g., Dry Fruits"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium mb-1">
                            Description <span className="text-red-500">*</span>
                            <span
                                className="ml-2 text-gray-400 cursor-pointer"
                                title="Provide a brief description of this category"
                            >
                                ⓘ
                            </span>
                        </label>
                        <textarea
                            {...register("description", { required: "Description is required" })}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                            rows={3}
                            placeholder="Describe this category"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm">{errors.description.message}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Category"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateCategory;
