import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {

    const storedUser =
        localStorage.getItem("user") ||
        sessionStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;

});

const [token, setToken] = useState(

    localStorage.getItem("token") ||

    sessionStorage.getItem("token")

);
const [authLoading, setAuthLoading] = useState(true);
useEffect(() => {
    const handleTokenRefreshed = (event) => {
    const data = event.detail;

    const rememberMe =
        localStorage.getItem("rememberMe") === "true";

    if (rememberMe) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));
    } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data));
    }

    setToken(data.token);
    setUser(data);
};

    const handleSessionExpired = () => {
        setToken(null);
        setUser(null);
    };

    window.addEventListener("auth:token-refreshed", handleTokenRefreshed);
    window.addEventListener("auth:session-expired", handleSessionExpired);

    return () => {
        window.removeEventListener("auth:token-refreshed", handleTokenRefreshed);
        window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
}, []);
const refreshAccessToken = async () => {

    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/refresh",
            {
                method: "POST",
                credentials: "include"
            }
        );

        if (response.status === 401) {
    const error = new Error("Session expired");
    error.sessionExpired = true;
    throw error;
}

if (!response.ok) {
    throw new Error("Unable to contact authentication server");
}

       const data = await response.json();

const rememberMe = localStorage.getItem("rememberMe") === "true";

if (rememberMe) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
} else {
    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("user", JSON.stringify(data));
}

setToken(data.token);
setUser(data);

return data.token;

} catch (error) {

    console.error("Token refresh failed:", error);

    if (error.sessionExpired) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("rememberMe");

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setToken(null);
        setUser(null);

    }

    return null;
}
};
useEffect(() => {

    const restoreSession = async () => {

        const storedToken =
            localStorage.getItem("token") ||
            sessionStorage.getItem("token");

        if (storedToken) {
            await refreshAccessToken();
        }

        setAuthLoading(false);
    };

    restoreSession();

}, []);
const login = (data, rememberMe) => {
    localStorage.setItem("rememberMe", String(rememberMe));
    localStorage.removeItem("token");
localStorage.removeItem("user");

sessionStorage.removeItem("token");
sessionStorage.removeItem("user");
    console.log("LOGIN FUNCTION CALLED");
    console.log("DATA:", data);

    if (rememberMe) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));

    } else {

        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data));

    }

    console.log("Stored user:",
        localStorage.getItem("user") ||
        sessionStorage.getItem("user")
    );

    setToken(data.token);
    setUser(data);

};
    

   const logout = async () => {

    try {

        await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/logout",
            {
                method: "POST",
                credentials: "include"
            }
        );

    } catch (error) {

        console.error("Logout error:", error);

    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("rememberMe");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);
    setToken(null);
};

    return (

        <AuthContext.Provider
    value={{
        token,
        user,
        login,
        logout,
        authLoading,
        refreshAccessToken
    }}
>
            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}