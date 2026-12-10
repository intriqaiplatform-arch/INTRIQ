import "./../styles/signup.css";
import { Link, useNavigate } from "react-router-dom";
import illustration from "../assets/signup-illustration.png";
import googleLogo from "../assets/google.png";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Signup() {
const navigate = useNavigate();

const [name, setName] = useState("");

const [email, setEmail] = useState("");

const [password, setPassword] = useState("");

const [confirmPassword, setConfirmPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);

const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [loading, setLoading] = useState(false);

const [error, setError] = useState("");

const [success, setSuccess] = useState("");
const hasMinLength = password.length >= 8;

const hasUpperCase = /[A-Z]/.test(password);

const hasNumber = /[0-9]/.test(password);

const hasSpecialCharacter = /[!@#$%^&*(),.?":{}|<>]/.test(password);

let strength = 0;

if (hasMinLength) strength++;

if (hasUpperCase) strength++;

if (hasNumber) strength++;

if (hasSpecialCharacter) strength++;

let strengthText = "Very Weak";

if (strength === 1) strengthText = "Weak";

if (strength === 2) strengthText = "Fair";

if (strength === 3) strengthText = "Good";

if (strength === 4) strengthText = "Strong";

const isPasswordValid =

    hasMinLength &&
    hasUpperCase &&
    hasNumber &&
    hasSpecialCharacter;

const handleSignup = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    if (password !== confirmPassword) {

        setError("Passwords do not match.");
        setLoading(false);
        return;

    }

    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/signup",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name,
                    email,
                    password

                })

            }
        );

        const data = await response.text();

        if (data === "User registered successfully") {

            setSuccess("Account created successfully.");

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } else {

            setError(data);

        }

    } catch {

        setError("Unable to connect to the server.");

    }

    setLoading(false);

};

    return (

        <section className="signup-page">

            <div className="signup-container">

                <div className="signup-left">

                    <img
                        src={illustration}
                        alt="Interview Illustration"
                    />

                    <h2>Start Your Journey.</h2>

                    <p>
                        Build confidence, practice interviews,
                        and prepare for your dream job with INTRIQ.
                    </p>

                </div>

               <div className="signup-right">

    <h1>Create Account</h1>

    <p className="signup-subtitle">

        Join INTRIQ and begin your interview preparation.

    </p>

    <form onSubmit={handleSignup}>

        <div className="input-group">

            <label>Full Name</label>

            <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

        </div>

        <div className="input-group">

            <label>Email Address</label>

            <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
            />

        </div>

        <div className="input-group">

            <label>Password</label>

            <div className="password-box">

                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create password"
                    value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                    type="button"
                    className="eye-button"
                    onClick={()=>
                        setShowPassword(!showPassword)
                    }
                >

                    {showPassword ? <FaEyeSlash/> : <FaEye/>}

                </button>

            </div>

{password.length > 0 && (

    <>
        <div className="strength-section">

            <p>
                Password Strength: <strong>{strengthText}</strong>
            </p>

            <div className="strength-bar">

                <div
                    className={`strength-fill strength-${strength}`}
                ></div>

            </div>

        </div>

        <div className="password-rules">

            <p className={hasMinLength ? "valid" : ""}>
                ✓ At least 8 characters
            </p>

            <p className={hasUpperCase ? "valid" : ""}>
                ✓ One uppercase letter
            </p>

            <p className={hasNumber ? "valid" : ""}>
                ✓ One number
            </p>

            <p className={hasSpecialCharacter ? "valid" : ""}>
                ✓ One special character
            </p>

        </div>
    </>

)}

        </div>

        <div className="input-group">

            <label>Confirm Password</label>

            <div className="password-box">

                <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e)=>setConfirmPassword(e.target.value)}
                    required
                />

                <button
                    type="button"
                    className="eye-button"
                    onClick={()=>
                        setShowConfirmPassword(!showConfirmPassword)
                    }
                >

                    {showConfirmPassword ? <FaEyeSlash/> : <FaEye/>}

                </button>

            </div>

        </div>
        {confirmPassword.length > 0 && (

    <p
        className={
            password === confirmPassword
                ? "password-match success"
                : "password-match error"
        }
    >

        {password === confirmPassword
            ? "✓ Passwords match"
            : "✗ Passwords do not match"}

    </p>

)}

       <button
    className="signup-button"
    type="submit"
    disabled={
        loading ||
        !isPasswordValid ||
        password !== confirmPassword
    }
>

            {loading ? "Creating..." : "Create Account"}

        </button>

        {success &&

            <p className="signup-success">

                {success}

            </p>

        }

        {error &&

            <p className="signup-error">

                {error}

            </p>

        }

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

        Already have an account?

        <Link to="/login">

            Sign In

        </Link>

    </p>

</div>

            </div>

        </section>

    );

}

export default Signup;