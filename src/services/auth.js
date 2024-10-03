import api from "./Api";
const { BASE_URL } = require("../lib/config");
import { retrieveAuthData, removeAuthData } from "./token";

export const login = async ({ email, password }) => {
    const response = await api.post(
        `${BASE_URL}/auth/login/admin`,
        { email, password },
        {
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    return response.data;
};

export const logout = async () => {
    const authData = await retrieveAuthData();
    const response = await api.post(
        `${BASE_URL}/auth/logout`,
        { refreshToken: authData?.refresh.token },
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authData?.access.token}`,
            },
        }
    );
    await removeAuthData();
    return response.data;
};

export function checkAuthToken() {
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.startsWith("access_token=")) {
            return true;
        }
    }

    return false;
}

export const forgotPassword = async ({ email }) => {
    const response = await api.post(`${BASE_URL}/auth/forgot-password`, {
        email,
    });
    return response.data;
};
