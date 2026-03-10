import { useDispatch } from "react-redux"
import { addToCart } from "../../cart/cartSlice";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ProductCard = ({product}) => {
    const dispatch = useDispatch();
    // console.log(product)

    return (
        <div className="bg-white dark:bg-gray-800 dark:text-white shadow rounded p-4 flex flex-col hover:shadow-lg transition">
            <Link to={`/product/${product.id}`} className="block">
                <img src={product.image} alt={product.title} className="h-40 object-contain" />
                <h3 className="mt-3 font-semibold line-clamp-2">{product.title}</h3>
                <p className="text-blue-600 font-bold mt-2">${product.price}</p>
            </Link>
            <button onClick={() => {
                dispatch(addToCart(product));
                toast.success("Added to cart");
            }}
            className="mt-auto bg-blue-500 text-white py-2 rounded cursor-pointer">
                Add to Cart
            </button>
        </div>
    )
}

export default ProductCard;