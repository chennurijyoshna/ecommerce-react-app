import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../utlis/axiosInstance";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (_, { rejectWithValue}) => {
    try{
        const response = await axiosInstance.get("/products");
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message || "An error occurred while fetching products.");
    }
});

const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        status: 'idle', //idle | loading | succeeded | failed
        error: null
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
})

export default productSlice.reducer;