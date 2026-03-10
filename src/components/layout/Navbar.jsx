import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom";
import DarkModeToggle from "../common/darkModeToggle";
import { logoutUser } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logoutUser());
        toast.success("Logged out successfully");
        navigate("/login");
    }
    return (
        <nav className="bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300 shadow sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between">
                <Link to="/" className="text-2xl font-bold text-blue-600">ShopPro</Link>
                <Link to="/cart" className="relative">
                    <FaShoppingCart size={22} />
                    {
                        cartItems.length > 0 && (
                            <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs px-2 rounded-full">
                                {cartItems.length}
                            </span>
                        )
                    }
                </Link>
                <DarkModeToggle />
                <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Logout</button>
            </div>
        </nav>
    )
};

export default Navbar;