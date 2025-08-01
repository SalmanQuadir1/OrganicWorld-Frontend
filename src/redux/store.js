import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/userSlice";
import categoryReducer from "./slice/categorySlice";
import brandReducer from "./slice/brandSlice";
const store = configureStore({
    reducer: {
        user: userReducer,
        categories: categoryReducer,
        brands: brandReducer,
    },
});

export default store;
