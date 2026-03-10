import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../features/products/productSlice";
import cartSlice from "../features/cart/cartSlice";
import authSlice from "../features/auth/authSlice";

const loadCart = () => {
    try {
        const data = localStorage.getItem('cart');
        return data?JSON.parse(data) : [];
    }
    catch{
        return [];
    }
}
export const store = configureStore({
    reducer: {
        products: productSlice, //products: productSlice, // if we export default productSlice.reducer then we can directly use productSlice here without .reducer
        cart: cartSlice,
        auth: authSlice
    },
    preloadedState: {
        cart: {
            items: loadCart()
        }
    }
})
// subscribe to store
store.subscribe(() => {
    localStorage.setItem('cart', JSON.stringify(store.getState().cart.items))
})