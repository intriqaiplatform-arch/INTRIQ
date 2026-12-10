import "./../styles/resetpassword.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
function ResetPassword() {

    const navigate = useNavigate();

    const verifiedEmail = sessionStorage.getItem("verifiedEmail");

    useEffect(() => {

        if (!verifiedEmail) {

            navigate("/forgot-password");

        }

    }, [verifiedEmail, navigate]);

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

const [loading, setLoading] = useState(false);

const [showPassword, setShowPassword] = useState(false);

const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const handleResetPassword = async () => {

    setError("");

    if (password !== confirmPassword) {

        setError("Passwords do not match.");

        return;

    }

    setLoading(true);

    try {

        const response = await fetch(

            "https://intriq-h8tb.onrender.com/api/auth/reset-password",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    email: sessionStorage.getItem("verifiedEmail"),

                    password: password

                })

            }

        );

        const data = await response.text();

        if (data === "Password reset successfully") {

            sessionStorage.removeItem("verifiedEmail");

            sessionStorage.removeItem("resetEmail");

            setSuccess("Password updated successfully!");

sessionStorage.removeItem("verifiedEmail");
sessionStorage.removeItem("resetEmail");

setTimeout(() => {

    navigate("/login");

}, 2000);

        }

        else {

            setError(data);

        }

    }

    catch {

        setError("Unable to connect to the server.");

    }

    setLoading(false);

};  
return (

        <section className="reset-page">

            <div className="reset-card">

                <h1>Reset Password</h1>

                <p>

                    Create a new secure password for your account.

                </p>

               <div className="input-group">

    <label>New Password</label>

    <div className="password-field">

        <input

            type={showPassword ? "text" : "password"}

            placeholder="Enter new password"

            value={password}

            onChange={(e) => setPassword(e.target.value)}

        />

        <button

            type="button"

            className="eye-button"

            onClick={() => setShowPassword(!showPassword)}

        >

            {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}

        </button>

    </div>

</div>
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
<div className="input-group">

    <label>Confirm Password</label>

    <div className="password-field">

        <input

            type={showConfirmPassword ? "text" : "password"}

            placeholder="Confirm password"

            value={confirmPassword}

            onChange={(e) => setConfirmPassword(e.target.value)}

        />

        <button

            type="button"

            className="eye-button"

            onClick={() => setShowConfirmPassword(!showConfirmPassword)}

        >

            {showConfirmPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}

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
               {success && (

    <p className="reset-success">

        ✅ {success}

    </p>

)}
                {error && (

    <p className="reset-error">

        {error}

    </p>

)}
<button

    className="update-password-btn"

    onClick={handleResetPassword}

    disabled={
        loading ||
        !isPasswordValid ||
        password !== confirmPassword
    }

>

    {loading ? "Updating..." : "Update Password"}

</button>

            </div>

        </section>

    );

}

export default ResetPassword;