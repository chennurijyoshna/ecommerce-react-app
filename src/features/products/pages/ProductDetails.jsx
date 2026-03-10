import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"
import NotFound from "../../../components/common/notFound";
import { useEffect } from "react";
import { fetchProducts } from "../productSlice";

const ProductDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { items } = useSelector((state) => state.products)
    const product = items.find((p) => p.id === Number(id));
    // fetch products if page opened directly
    useEffect(() => {
        if(items.length === 0){
            dispatch(fetchProducts());
        }
    }, [dispatch, items.length]);
    if(!product){
        // return <p className="text-center mt-10">Product not found</p>;
        return <NotFound />
    }
    return (
        <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">
            <img src={product.image} alt={product.title} className="h-96 object-contain" />
            <div>
                <h2 className="text-3xl font-bold">{product.title}</h2>
                <p className="text-blue-600 text-xl mt-4">${product.price}</p>
                <p className="mt-6 text-gray-600 dark:text-white">{product.description}</p>
            </div>
        </div>
    );
};

export default ProductDetails;