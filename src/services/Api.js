import axios from "axios";
import { retrieveAuthData, RefreshToken, storeAuthData } from "./token";

const api = axios.create({
    baseURL:
        process.env.REACT_APP_SERVER_BASE_URL || "http://localhost:3001/api/",
});

api.interceptors.request.use(
    async (config) => {
        const authData = await retrieveAuthData();

        if (authData) {
            config.headers.Authorization = `Bearer ${authData?.access.token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response &&
            error.response.status === 401 &&
            !originalRequest._retry &&
            originalRequest.url !== "/Login"
        ) {
            originalRequest._retry = true;

            const refreshToken = retrieveAuthData().tokens.refresh.token;

            if (refreshToken) {
                try {
                    const response = await RefreshToken();

                    if (
                        response &&
                        response.data &&
                        response.data.AccessToken
                    ) {
                        storeAuthData(
                            response.data.accessToken,
                            response.data.refreshToken,
                            response.data.ExpiresIn
                        );
                        originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
                        return axios(originalRequest);
                    } else {
                        console.error("No New refreshed token");
                    }
                } catch (refreshError) {
                    console.error("Failed to refresh token:", refreshError);
                }
            } else {
                return Promise.reject({ redirectToLogin: true });
            }
        }
        return Promise.reject(error);
    }
);

export default api;
