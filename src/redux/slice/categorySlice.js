import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";
import { createCategory as createCategoryEndpoint, delCategory, getCategories } from "../../utils/Constants";
import { toast } from "react-toastify";

// Fetch categories with pagination
export const fetchCategories = createAsyncThunk(
    "categories/fetchAll",
    async ({ page, size, search }, { rejectWithValue }) => {
        try {
            const response = await api.get(getCategories, {
                params: { page, size, search }
            });
            return {
                list: response.data.categories || [],
                totalPages: response.data.totalPages || 1
            };
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch categories");
        }
    }
);

// Create category
export const createCategory = createAsyncThunk(
    "categories/create",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(createCategoryEndpoint, data);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to create category");
        }
    }
);

// Edit category
export const editCategory = createAsyncThunk(
    "categories/edit",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await api.put(`/api/categories/${id}`, data);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to edit category");
        }
    }
);

// Delete category
export const deleteCategory = createAsyncThunk(
    "categories/delete",
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`${delCategory}/${id}`);
            toast.success("Category Deleted Successfully !!");
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to delete category");
        }
    }
);

const categorySlice = createSlice({
    name: "categories",
    initialState: {
        list: [],
        totalPages: 1,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload.list;
                state.totalPages = action.payload.totalPages;
                state.error = null;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create
            .addCase(createCategory.pending, (state) => {
                state.loading = true;
            })
            .addCase(createCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.list.unshift(action.payload); // Add new at top
                state.error = null;
            })
            .addCase(createCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Edit
            .addCase(editCategory.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.list.findIndex(
                    (cat) => cat.categoryId === action.payload.categoryId
                );
                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            })

            // Delete
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.list = state.list.filter(
                    (cat) => cat.categoryId !== action.payload
                );
            });
    },
});

export default categorySlice.reducer;
