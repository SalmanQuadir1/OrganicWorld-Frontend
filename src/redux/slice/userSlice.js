import { createSlice } from "@reduxjs/toolkit";
import { isTokenExpired } from "../../utils/JwtHelper";

const storedToken = localStorage.getItem("token");
const validToken = storedToken && !isTokenExpired(storedToken) ? storedToken : null;

const initialState = {
    token: validToken,
    userName: null,
    user: {},
    role: null,
    isAuthenticated: !!validToken,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.token = action.payload.token;
            state.userName = action.payload.userName;
            state.user = action.payload.user;
            state.role = action.payload.role;
            state.isAuthenticated = true;
            localStorage.setItem("token", action.payload.token); // <-- store token
        },
        logout: (state) => {
            state.token = null;
            state.userName = null;
            state.user = null;
            state.role = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
        },
    },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
