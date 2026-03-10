import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../productSlice";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../../../components/common/skeletonCard";
import useDebounce from "../../../hooks/useDebounce";

const Home = () => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.products);

    // filters
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 2000);
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");

    const filteredProducts = useMemo(() => {
        let filtered = items;

        if(debouncedSearch){
            filtered = filtered.filter((p) => p.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
        }

        if(category !== "all"){
            filtered = filtered.filter((p) => p.category === category);
        }

        if(sort === "low"){
            filtered = [...filtered].sort((a,b) => a.price-b.price);
        }

        if(sort === "high"){
            filtered = [...filtered].sort((a,b) => b.price-a.price);
        }

        return filtered;
   }, [items, debouncedSearch, category, sort]);

   // pagination can also be implemented here by slicing the filteredProducts array based on current page and items per page
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const paginationProducts = useMemo(() => {
        const start = (currentPage - 1)*itemsPerPage;
        return filteredProducts.slice(start, start + itemsPerPage);
    }, [filteredProducts, currentPage]);

    // fetch products on component mount
    useEffect(()=>{
        if(status === 'idle'){
            dispatch(fetchProducts());
        }
    },[dispatch, status]);

    if(status === 'failed'){
        return <p className="text-center text-red-500">{error}</p>
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className = "flex flex-col md:flex-row gap-4 mb-6">

                {/* search */}
                <input type="text" placeholder="Search..." value={search} onChange={(e)=>setSearch(e.target.value)} className="border px-3 py-2 rounded bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300" />

                {/* category */}
                <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border px-3 py-2 rounded bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300">
                    <option value="all">All</option>
                    <option value="electronics">Electronics</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="men's clothing">Men</option>
                    <option value="women's clothing">Women</option>
                </select>

                {/* sort */}
                <select value={sort} onChange={(e)=>setSort(e.target.value)} className="border px-3 py-2 rounded bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300">
                    <option value="default">Default</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {
                    status === 'loading' ? Array.from({ length: 8 }).map((_, index) => (
                                <SkeletonCard key={index} />
                                ))
                                : paginationProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))
                }
            </div>

            {/* pagination buttons */}
            <div className="flex justify-center mt-8 gap-4">
                <button onClick={()=>setCurrentPage((p)=>p-1)} disabled={currentPage === 1} style={{cursor: currentPage === 1 ? 'not-allowed' : 'pointer'}} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">Prev</button>
                <button onClick={()=>setCurrentPage((p)=>p+1)} disabled={currentPage*itemsPerPage >= filteredProducts.length} style={{cursor: currentPage*itemsPerPage >= filteredProducts.length ? 'not-allowed' : 'pointer'}} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">Next</button>
            </div>
        </div>
    );
};

export default Home;