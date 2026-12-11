
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function OAuth2Callback() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { login } = useAuth();
    const started = useRef(false);

   useEffect(() => {

    if (started.current) return;
    started.current = true;

    const id = searchParams.get("id");
        const name = searchParams.get("name");
        const email = searchParams.get("email");

        const completeGoogleLogin = async () => {
            try {
                if (!email) {
                    throw new Error("Google login email is missing");
                }

                const response = await fetch(
                    "https://intriq-h8tb.onrender.com/api/auth/refresh",
                    {
                        method: "POST",
                        credentials: "include"
                    }
                );

                if (!response.ok) {
                    throw new Error("Could not complete Google login");
                }

                const data = await response.json();

                const userData = {
                    token: data.token,
                    id: data.id ?? (id ? Number(id) : null),
                    name: data.name || name || "Google User",
                    email: data.email || email
                };

                login(userData, true);

                window.location.replace("/dashboard");

            } catch (error) {
                console.error("Google login failed:", error);
                navigate("/login?error=google_login_failed", {
                    replace: true
                });
            }
        };

        completeGoogleLogin();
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
            <div style={{ textAlign: "center", padding: "40px" }}>
                <h2 style={{ marginBottom: "10px", color: "#1f2937" }}>
                    Signing you in...
                </h2>
                <p style={{ color: "#6b7280" }}>
                    Please wait while we complete your Google login.
                </p>
            </div>
        </div>
    );
}

export default OAuth2Callback;
