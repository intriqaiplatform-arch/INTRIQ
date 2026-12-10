import "./../styles/forgotpassword.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function ForgotPassword() {
const [email, setEmail] = useState(

    sessionStorage.getItem("resetEmail") || ""

);

const [error, setError] = useState("");
const [loading, setLoading] = useState(false);
const navigate = useNavigate();
const handleSendOtp = async () => {

    setError("");
    setLoading(true);

    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/forgot-password",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    email: email

                })

            }

        );

        const data = await response.text();

        if (data === "OTP sent successfully") {

            sessionStorage.setItem("resetEmail", email);

            navigate("/verify-otp");

        }

        else {
setLoading(false);
            setError(data);

        }

    }

    catch {

       setLoading(false);

setError("Unable to connect to the server.");

    }

};
    return (

        <section className="forgot-page">

            <div className="forgot-card">

                <h1>Forgot Password?</h1>

                <p>

                    Enter the email associated with your account and we'll
                    send you a verification code.

                </p>

                <div className="input-group">

                    <label>Email Address</label>

                  <input
    type="email"
    placeholder="you@example.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>

                </div>

             <button
    className="send-otp-btn"
    onClick={handleSendOtp}
    disabled={loading}
>

    {loading ? "Sending..." : "Send Verification Code"}

</button>  
{error && (

    <p className="forgot-error">

        {error}

    </p>

)}

                <p className="back-login">

                    Remember your password?

                    <Link to="/login">

                        Sign In

                    </Link>

                </p>

            </div>

        </section>

    );

}

export default ForgotPassword;