import axios from "axios";

const axiosInstance = axios.create({
    baseURL: 'https://fakestoreapi.com',
    timeout: 5000
});
// request Interceptor
axiosInstance.interceptors.request.use(
    (config)=>{
        console.log("Request Sent");
        console.log(config);
        return config;
    },
    (error) => Promise.reject(error)
);
// Response Interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error : ", error.response?.data);
        return Promise.reject(error);
    }
);
export default axiosInstance;