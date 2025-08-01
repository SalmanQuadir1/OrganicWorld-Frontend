import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCategory, fetchCategories } from "../../../redux/slice/categorySlice";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ManageCategories = () => {
    const dispatch = useDispatch();
    const { list, loading, error, totalPages } = useSelector((state) => state.categories);

    // Backend pagination & search state
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 10;

    useEffect(() => {
        dispatch(fetchCategories({ page: currentPage, size: itemsPerPage, search: searchTerm }));
    }, [dispatch, currentPage, searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // reset page on search
    };

    const handlePageChange = (page) => {
        if (page >= 0 && page < totalPages) {
            setCurrentPage(page);
        }
    };
    const handleDeleteCategory = (cat) => {


        dispatch(deleteCategory(cat.categoryId)).unwrap();





    }


    return (
        <div className="p-6">
            {/* Header Bar with Title + Breadcrumb */}
            <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-lg shadow-lg">
                <h2 className="text-lg font-bold text-gray-600">Manage Categories</h2>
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
                        <li className="text-gray-700 font-medium">Manage Categories</li>
                    </ol>
                </nav>
            </div>

            {/* Card */}
            <div className="bg-white rounded-lg shadow-lg p-6">
                {/* Search */}
                <div className="flex justify-between mb-4">
                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="border px-3 py-2 rounded-lg w-1/3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>

                {/* Table */}
                {loading ? (
                    <p>Loading categories...</p>
                ) : error ? (
                    <p className="text-red-500">{error}</p>
                ) : (
                    <table className="w-full border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="p-3 border">Name</th>
                                <th className="p-3 border">Description</th>
                                <th className="p-3 border">Created At</th>
                                <th className="p-3 border text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {list?.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-4">
                                        No categories found
                                    </td>
                                </tr>
                            ) : (
                                list?.map((cat, index) => (
                                    <tr
                                        key={cat.categoryId}
                                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                                    >
                                        <td className="p-3 border">{cat.name}</td>
                                        <td className="p-3 border">{cat.description}</td>
                                        <td className="p-3 border">
                                            {new Date(cat.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="p-3 border text-center flex justify-center gap-3">
                                            <button
                                                className="text-blue-500 hover:text-blue-700"
                                                onClick={() => alert("Edit functionality coming soon")}
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                className="text-red-500 hover:text-red-700"
                                                onClick={() => handleDeleteCategory(cat)}
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}

                {/* Pagination */}
                <div className="flex justify-center mt-4 gap-2">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 0}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <span className="px-3 py-1">
                        {currentPage + 1} / {totalPages || 1}
                    </span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage + 1 >= totalPages}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ManageCategories;
