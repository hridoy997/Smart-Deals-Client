import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const axiosInstance = axios.create({
    baseURL: `${import.meta.env.VITE_SERVER_BASE_URL}`,
});

const useAxiosSecure = () => {

    const { user, logOutUser } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {

        // Add a request interceptor
        const requestInterceptor = axiosInstance.interceptors.request.use(
            async (config) => {
                const token = localStorage.getItem("accessToken") || await user?.accessToken;
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Add a response interceptor
        const responseInterceptor = axiosInstance.interceptors.response.use(
            (res) => {
                return res;
            },
            async (err) => {
                const status = err?.response?.status;
                if (status === 401 || status === 403) {
                    // Handle unauthorized access, e.g., log out the user or show a message
                    console.error("Unauthorized access - logging out");
                    // You can also add logic to log out the user here if needed
                    await logOutUser()
                        .then(() => {
                            navigate("/login");
                        })
                        .catch((logoutError) => {
                            console.error("Error during logout:", logoutError);
                        });
                }
                return Promise.reject(err);
            }
        );

        return () => {
            axiosInstance.interceptors.request.eject(requestInterceptor);
            axiosInstance.interceptors.response.eject(responseInterceptor);
        }

    }, [user, logOutUser, navigate]);

    return axiosInstance;
};


export default useAxiosSecure;