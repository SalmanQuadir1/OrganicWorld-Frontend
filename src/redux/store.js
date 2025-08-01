import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/userSlice";
import categoryReducer from "./slice/categorySlice";
import brandReducer from "./slice/brandSlice";
import subCategoryReducer from "./slice/subCategorySlice";
const store = configureStore({
    reducer: {
        user: userReducer,
        categories: categoryReducer,
        subcategories: subCategoryReducer,
        brands: brandReducer,
    },
});

export default store;
