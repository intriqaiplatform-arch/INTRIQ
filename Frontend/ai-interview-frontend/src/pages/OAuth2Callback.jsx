import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function OAuth2Callback() {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { login } = useAuth();

    useEffect(() => {

        const token = searchParams.get("token");
        const id = searchParams.get("id");
        const name = searchParams.get("name");
        const email = searchParams.get("email");

        console.log("🔥 GOOGLE CALLBACK");
        console.log("Token received:", !!token);
        console.log("ID:", id);
        console.log("Name:", name);
        console.log("Email:", email);

        if (!token || !email) {

            console.error("❌ Google login data missing");

            navigate("/login?error=google_login_failed", {
                replace: true
            });

            return;
        }

        const userData = {
            token: token,
            id: id ? Number(id) : null,
            name: name || "Google User",
            email: email
        };

        console.log("🔥 Saving Google user:", userData);

        // Store through the existing AuthContext
        login(userData, true);

        console.log("✅ Google login stored successfully");

        // Give React a moment to update AuthContext,
        // then reload into the protected dashboard.
        setTimeout(() => {

            window.location.replace("/dashboard");

        }, 100);

    }, [searchParams, login, navigate]);

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f7f8ff",
                fontFamily: "Arial, sans-serif"
            }}
        >

            <div
                style={{
                    textAlign: "center",
                    padding: "40px"
                }}
            >

                <h2
                    style={{
                        marginBottom: "10px",
                        color: "#1f2937"
                    }}
                >
                    Signing you in...
                </h2>

                <p
                    style={{
                        color: "#6b7280"
                    }}
                >
                    Please wait while we complete your Google login.
                </p>

            </div>

        </div>

    );

}

export default OAuth2Callback;