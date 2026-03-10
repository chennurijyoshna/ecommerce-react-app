import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../authSlice";
import { toast } from "react-toastify";

const Register = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
                                                email: "",
                                                password : ""
                                            })

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
         if(!formData.email || !formData.password){
            toast.error("Please fill all fields");
            return;
         }
         dispatch(registerUser(formData));
         toast.success("Registration successful");
         navigate("/login");
    };

    return (
        <div className="flex justify-center mt-20">
            <form onSubmit={handleSubmit} className="border p-6 rounded space-y-4 w-80">
                <h2 className="text-xl font-bold text-center">Register</h2>
                <input type="email" name="email" placeholder="Email" className="border w-full p-2 text-black" onChange={handleChange} />
                <input type="password" name="password" placeholder="Password" className="border w-full p-2 text-black" onChange={handleChange} />
                <button type="submit" className="bg-blue-600 text-white w-full p-2">Register</button>
            </form>
        </div>
    );
};

export default Register;