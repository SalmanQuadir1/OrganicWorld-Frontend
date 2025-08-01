import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";

// Fetch all brands
export const fetchBrands = createAsyncThunk(
    "brands/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/brands");
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch brands");
        }
    }
);

// Create brand
export const createBrand = createAsyncThunk(
    "brands/create",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post("/brands", data);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to create brand");
        }
    }
);

const brandSlice = createSlice({
    name: "brands",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchBrands.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchBrands.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchBrands.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create
            .addCase(createBrand.pending, (state) => {
                state.loading = true;
            })
            .addCase(createBrand.fulfilled, (state, action) => {
                state.loading = false;
                state.list.push(action.payload);
            })
            .addCase(createBrand.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default brandSlice.reducer;
