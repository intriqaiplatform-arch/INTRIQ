import "./../styles/login.css";
import { Link, useNavigate } from "react-router-dom";
import illustration from "../assets/login-illustration.png";
import googleLogo from "../assets/google.png";
import { useState } from "react";
import {
    HiOutlineEye,
    HiOutlineEyeSlash
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";
function Login() {
const [email, setEmail] = useState("");

const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [error, setError] = useState("");
const [rememberMe, setRememberMe] = useState(false);

const navigate = useNavigate();
const { login } = useAuth();
const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/login",
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
               body: JSON.stringify({
    email,
    password,
    rememberMe
})
            }
        );

        const text = await response.text();

        let data = {};

        // Safely parse the server response
        if (text) {

            try {

                data = JSON.parse(text);

            } catch (parseError) {

                console.log(
                    "Server response was not JSON:",
                    text
                );

            }

        }

        console.log("Login Status:", response.status);
        console.log("Login Response:", data);

        // Wrong email or password
        if (response.status === 401) {

            setError("Invalid email or password.");

            return;
        }

        // Other server errors
        if (!response.ok) {

            setError(
                data.message ||
                "Something went wrong. Please try again."
            );

            return;
        }

        // Successful login
        login(data, rememberMe);

        navigate("/dashboard");

    } catch (error) {

        console.error("Login Error:", error);

        setError(
            "Unable to connect to the server. Please try again."
        );

    }
};
    return (

        <section className="login-page">

            <div className="login-container">

                <div className="login-left">

                    <img
                        src={illustration}
                        alt="Interview Illustration"
                    />

                    <h2>Welcome Back.</h2>

                    <p>
                        Continue your interview journey with confidence.
                        Practice, improve, and get one step closer to your
                        next opportunity.
                    </p>

                </div>

                <div className="login-right">

                    <h1>Sign In</h1>

                    <p className="login-subtitle">
                        Sign in to continue your interview preparation.
                    </p>

                   <form onSubmit={handleLogin}>

                        <div className="input-group">

                            <label>Email Address</label>

                           <input
    type="email"
    placeholder="you@example.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>

                        </div>
<div className="input-group">

    <label>Password</label>

    <div className="password-box">

        <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />

        <button
            type="button"
            className="eye-button"
            onClick={() =>
                setShowPassword(!showPassword)
            }
        >
            {showPassword ? (
                <HiOutlineEyeSlash />
            ) : (
                <HiOutlineEye />
            )}
        </button>

    </div>

</div>

           <div className="login-options">

                            <label>

                                <input
    type="checkbox"
    checked={rememberMe}
    onChange={(e) => setRememberMe(e.target.checked)}
/>

                                Remember me

                            </label>

                            <Link to="/forgot-password">
    Forgot Password?
</Link>

                        </div>
                        {error && (

    <p className="login-error">

        {error}

    </p>

)}

                        <button
                            className="login-button"
                            type="submit"
                        >
                            Sign In
                        </button>

                    </form>

                    <div className="divider">

                        <span>OR</span>

                    </div>
<button
    type="button"
    className="google-button"
    onClick={() => {
        window.location.href =
            "https://intriq-h8tb.onrender.com/oauth2/authorization/google";
    }}
>

    <img
        src={googleLogo}
        alt="Google"
    />

    Continue with Google

</button>

                    <p className="signup-text">

                        New to INTRIQ?

                        <Link to="/signup">
                            Create an account
                        </Link>

                    </p>

                </div>

            </div>

        </section>

    );

}

export default Login;