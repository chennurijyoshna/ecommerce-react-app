import { useDispatch, useSelector } from "react-redux"
import { removeFromCart, updateQuantity } from "../cartSlice";

const CartPage = () => {
    const { items} = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const total = items.reduce((acc, item) => acc + item.price*item.quantity, 0);

    return (
        <div className = "max-w-4xl mx-auto p-6">
            {
                items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center mb-4">
                        <h3>{item.title}</h3>
                        <input type="number" value={item.quantity} min="1" onChange={(e)=>dispatch(updateQuantity({id: item.id, quantity: Number(e.target.value)}))} className="border w-16 text-center bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300" />
                        <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500 hover:text-red-700">Remove</button>
                    </div>
                ))
            }
            <h2 className="text-xl font-bold mt-6">Total: ${total.toFixed(2)}</h2>
        </div>
    )
}
export default CartPage;