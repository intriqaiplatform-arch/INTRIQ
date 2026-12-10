import { createContext, useContext, useState } from "react";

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
const login = (data, rememberMe) => {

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

                logout

            }}

        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}