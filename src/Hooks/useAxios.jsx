import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `${import.meta.env.VITE_SERVER_BASE_URL}`,
});

const UseAxios = () => {
    return axiosInstance;
};

export default UseAxios;