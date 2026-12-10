import "./../styles/verifyotp.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineLockClosed } from "react-icons/hi2";

function VerifyOtp() {

    const [otp, setOtp] = useState(
        ["", "", "", "", "", ""]
    );
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const email = sessionStorage.getItem("resetEmail");
    const handleVerifyOtp = async () => {

    setError("");
    setSuccess("");
setResending(true);
    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/verify-otp",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    otp: otp.join("")
                })
            }
        );

        const data = await response.text();

        if (data === "OTP verified successfully") {

            sessionStorage.setItem("verifiedEmail", email);

            navigate("/reset-password");

        } else {

            setError(data);

        }

    } catch {

        setError("Unable to connect to the server.");

    }

};
    const handleResendOtp = async () => {

    setError("");
    setSuccess("");

    try {

        const response = await fetch(
            "https://intriq-h8tb.onrender.com/api/auth/forgot-password",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: sessionStorage.getItem("resetEmail")
                })
            }
        );

        const data = await response.text();

        if (data === "OTP sent successfully") {

            setSuccess("A new verification code has been sent.");

            setOtp(["", "", "", "", "", ""]);

            setTimer(60);
            setResending(false);

            inputRefs.current[0]?.focus();

        } else {
            setResending(false);

            setError(data);

        }

    } catch {
setResending(false);
        setError("Unable to resend OTP.");

    }

};

    const [timer, setTimer] = useState(60);

const [error, setError] = useState("");

const [success, setSuccess] = useState("");
const [resending, setResending] = useState(false);
useEffect(() => {

    if (timer === 0) return;

    const interval = setInterval(() => {

        setTimer((previousTime) => previousTime - 1);

    }, 1000);

    return () => clearInterval(interval);

}, [timer]);
useEffect(() => {

    if (!email) {

        navigate("/forgot-password");

        return;

    }

    inputRefs.current[0]?.focus();

}, [email, navigate]);

const maskEmail = (email) => {

    if (!email) return "";

    const [name, domain] = email.split("@");

    return `${name.substring(0,2)}*****@${domain}`;

};
    return (

        <section className="verify-page">

            <div className="verify-card">
                <div className="lock-icon">

    <HiOutlineLockClosed />

</div>

                <h1>Verify Your Email</h1>

                <p className="verify-text">

    We've sent a 6-digit verification code to

</p>

<div className="email-box">

    📧 {maskEmail(email)}

</div>
                <div className="otp-container">

    {otp.map((digit, index) => (

        <input

            key={index}
            ref={(element) => inputRefs.current[index] = element}

            className="otp-input"

            type="text"

            maxLength={1}

            value={digit}

           onChange={(e) => {

    const value = e.target.value;

    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {

        inputRefs.current[index + 1].focus();

    }

}}
onKeyDown={(e) => {

    if (
        e.key === "Backspace" &&
        otp[index] === "" &&
        index > 0
    ) {

        inputRefs.current[index - 1].focus();

    }

}}
onPaste={(e) => {

    e.preventDefault();

    const pastedData = e.clipboardData
        .getData("text")
        .trim();

    if (!/^\d{6}$/.test(pastedData)) {

        return;

    }

    const newOtp = pastedData.split("");

    setOtp(newOtp);

    inputRefs.current[5].focus();

}}

        />
        

    ))}

</div>
<button

    className="verify-button"

    onClick={handleVerifyOtp}

>

    Verify Code

</button>
{success && (

    <p className="otp-success">

        {success}

    </p>

)}
{error && (

    <p className="otp-error">

        {error}

    </p>

)}
<div className="resend-section">

    {timer > 0 ? (

        <p>

            Didn't receive the code?

            <br />

            <span>Resend in {timer}s</span>

        </p>

    ) : (

     <button

    className="resend-button"

    onClick={handleResendOtp}

    disabled={resending}

>

    {resending ? "Sending..." : "Resend Code"}

</button>

    )}

</div>

            </div>

        </section>

    );

}

export default VerifyOtp;