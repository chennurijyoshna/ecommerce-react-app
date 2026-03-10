import { createSlice } from "@reduxjs/toolkit";

const storedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
    user : storedUser || null,
    isAuthenticated : !!storedUser
};

const authSlice = createSlice({
    name : "auth",
    initialState,
    reducers: {
        registerUser(state, action){
            const user = action.payload;
            localStorage.setItem("user", JSON.stringify(user));
            state.user = user;
            state.isAuthenticated = false;
        },
        loginUser(state, action){
            const storedUser = JSON.parse(localStorage.getItem("user"));
            const { email, password } = action.payload;
            if( storedUser && storedUser.email === email && storedUser.password === password){
                state.user = storedUser;
                state.isAuthenticated = true;
            }
        },
        logoutUser(state){
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("user");
        },
    },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;

export default authSlice.reducer;