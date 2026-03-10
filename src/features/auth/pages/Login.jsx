import { useState } from "react";
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../authSlice";

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
                                        email: "",
                                        password: ""
                                    });
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]:e.target.value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("user"));
        if(!storedUser){
            toast.error("Please register first");
            navigate("/register");
            return;
        }
        if(storedUser.email !== formData.email || storedUser.password !== formData.password){
            toast.error("Invalid credentials");
            return;
        }
        dispatch(loginUser(formData));
        toast.success("Login successful");
        navigate("/");
    };

    return (
        <div className="flex justify-center mt-20">
            <form onSubmit={handleSubmit} className="border p-6 rounded space-y-4 w-80">
                <h2 className="text-xl font-bold text-center">Login</h2>
                <input type="email" name="email" placeholder="Email" className="border w-full p-2 text-black" onChange={handleChange} />
                <input type="password" name="password" placeholder="Password" className="border w-full p-2 text-black" onChange={handleChange} />
                <button type="submit" className="bg-green-600 text-white w-full p-2">Login</button>
            </form>
        </div>
    );
};

export default Login;