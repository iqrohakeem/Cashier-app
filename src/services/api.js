import axios from "axios";

let bearerToken = null;
const axiosInstance = axios.create();

export const setAxiosInstance = (token) => {
  axiosInstance.defaults.headers.Authorization = `bearer ${token}`
};

axiosInstance.interceptors.request.use((axiosConfig) => {
    return axiosConfig;
})

export default axiosInstance;