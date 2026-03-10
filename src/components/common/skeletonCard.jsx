const SkeletonCard = () => {
    return (
        <div className = "animate-pulse bg-white p-4 rounded shadow dark:bg-gray-800 transition-colors duration-300">
            <div className = "h-40 bg-gray-300 mb-4 dark:bg-gray-700 transition-colors duration-300"></div>
            <div className = "h-4 bg-gray-300 mb-2 dark:bg-gray-700 transition-colors duration-300"></div>
            <div className = "h-4 bg-gray-300 w-1/2 dark:bg-gray-700 transition-colors duration-300"></div>
        </div>
    );
};

export default SkeletonCard;