import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import SkeletonCard from "../components/common/skeletonCard";
import NotFound from "../components/common/notFound";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import ProtectedRoute from "./ProtectedRoute";

const Home = lazy(()=>import("../features/products/pages/Home"));
const CartPage = lazy(()=>import("../features/cart/pages/CartPage"));
const ProductDetails = lazy(()=>import("../features/products/pages/ProductDetails"))

const AppRoutes = () => {
    return (
        <Suspense fallback = {<p className="text-3xl font-bold mt-10 text-center">Loading...</p>}>
            <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                </Route>
                {/* Not Found */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;