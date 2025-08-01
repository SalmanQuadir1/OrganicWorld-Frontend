import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";
import { createSubCategoryEndpoint } from "../../utils/Constants";

// Create SubCategory
export const createSubCategory = createAsyncThunk(
    "subcategories/create",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(createSubCategoryEndpoint, data);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to create subcategory");
        }
    }
);

const subCategorySlice = createSlice({
    name: "subcategories",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createSubCategory.pending, (state) => {
                state.loading = true;
            })
            .addCase(createSubCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.list.push(action.payload);
                state.error = null;
            })
            .addCase(createSubCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default subCategorySlice.reducer;
