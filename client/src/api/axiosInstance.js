import axios from "axios";

const baseURL = "http://localhost:5255"; 

const axiosInstance = axios.create({
    baseURL,
    timeout: 60000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;
