const setCookie = (name, value, days) => {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "; expires=" + date.toUTCString();
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
};

const getCookie = (name) => {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
};

const eraseCookie = (name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const storeAuthData = (data) => {
    const tokens = data;
    setCookie("access_token_expires", tokens.access.expires ?? "", 1);
    setCookie("access_token", tokens.access.token, 1);
    setCookie("refresh_token_expires", tokens.refresh.expires ?? "", 30);
    setCookie("refresh_token", tokens.refresh.token, 30);
};

export const retrieveAuthData = () => {
    const accessToken = getCookie("access_token");
    const accessExpires = getCookie("access_token_expires");
    const refreshToken = getCookie("refresh_token");
    const refreshExpires = getCookie("refresh_token_expires");

    const tokens = {
        access: {
            expires: accessExpires,
            token: accessToken ?? "",
        },
        refresh: {
            expires: refreshExpires,
            token: refreshToken ?? "",
        },
    };

    if (!accessExpires || !accessToken || !refreshExpires || !refreshToken) {
        return null;
    }

    return tokens;
};

export const RefreshToken = async () => {
    const authData = await retrieveAuthData();

    const response = await axios.get(`http://localhost:3001/refresh-token`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.tokens.access.token}`,
        },
    });
    return response.data;
};

export const removeAuthData = () => {
    eraseCookie("access_token_expires");
    eraseCookie("access_token");
    eraseCookie("refresh_token_expires");
    eraseCookie("refresh_token");
};
