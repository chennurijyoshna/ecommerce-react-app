import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="text-center mt-20">
            <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
            <Link to="/" className="text-blue-500 mt-4 block">Go Back Home</Link>
        </div>
    )
}

export default NotFound;