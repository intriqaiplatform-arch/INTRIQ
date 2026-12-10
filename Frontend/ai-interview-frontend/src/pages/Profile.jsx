import "./../styles/profile.css";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import {
    HiOutlineUserCircle,
    HiOutlineEnvelope,
    HiOutlinePencil
} from "react-icons/hi2";

import { useState } from "react";

import {
    HiOutlineCheckCircle,
    HiOutlineXMark
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {

    const navigate = useNavigate();
const { logout } = useAuth();

    const user = JSON.parse(
        sessionStorage.getItem("user") ||
        localStorage.getItem("user") ||
        "null"
    );

    const [name, setName] = useState(
        user?.name || ""
    );

    const [email, setEmail] = useState(
        user?.email || ""
    );

    const [editing, setEditing] = useState(false);

const [saving, setSaving] = useState(false);

const [error, setError] = useState("");

const [showSuccess, setShowSuccess] = useState(false);

const [successMessage, setSuccessMessage] = useState("");

const [emailChanged, setEmailChanged] = useState(false);

    const handleSave = async () => {

        if (!name.trim()) {

            setError("Name cannot be empty.");
            return;

        }

        if (!email.trim()) {

            setError("Email cannot be empty.");
            return;

        }

        const token =
            localStorage.getItem("token") ||
            sessionStorage.getItem("token");

        if (!token) {

            navigate("/login");
            return;

        }

        setSaving(true);
        setError("");

        try {

            const response = await fetch(
                "https://intriq-h8tb.onrender.com/api/profile",
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim()
                    })
                }
            );

            if (!response.ok) {

                const message =
                    await response.text();

                throw new Error(
                    message || "Failed to update profile."
                );

            }

            const updatedUser =
                await response.json();

            /*
             * Update the locally stored user.
             */

            if (localStorage.getItem("user")) {

                localStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );

            }

            if (sessionStorage.getItem("user")) {

                sessionStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );

            }

            /*
             * Check whether email changed.
             */

            const emailChanged =
                user?.email !== updatedUser.email;

            setName(updatedUser.name || "");
            setEmail(updatedUser.email || "");

            setEditing(false);

            /*
             * If email changed, the existing JWT still
             * contains the old email.
             *
             * Therefore we log the user out and require
             * login with the new email.
             */

           if (emailChanged) {

    setEmailChanged(true);

    setSuccessMessage(
        "Your email has been updated successfully. Please log in again using your new email."
    );

    setShowSuccess(true);

} else {

    setEmailChanged(false);

    setSuccessMessage(
        "Your profile information has been updated successfully."
    );

    setShowSuccess(true);

}

        } catch (error) {

            console.error(
                "Profile update error:",
                error
            );

            setError(
                error.message ||
                "Failed to update profile."
            );

        } finally {

            setSaving(false);

        }

    };
const handleSuccessContinue = async () => {

    setShowSuccess(false);

    await logout();

    navigate("/login");

};
    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="profile-page">

                    <div className="profile-page-header">

                        <h1>
                            My Profile
                        </h1>

                        <p>
                            Manage your personal information.
                        </p>

                    </div>


                    <div className="profile-card">

                        <div className="profile-main">

                            <div className="large-profile-avatar">

                                <HiOutlineUserCircle />

                            </div>


                            <div className="profile-main-info">

                                <h2>
                                    {name || "User"}
                                </h2>

                             
                            </div>

                        </div>


                        <div className="profile-divider"></div>


                        <div className="profile-details">

                            <div className="profile-field">

                                <label>
                                    Full Name
                                </label>

                                {editing ? (

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                    />

                                ) : (

                                    <div className="profile-value">

                                        <HiOutlineUserCircle />

                                        <span>
                                            {name || "Not provided"}
                                        </span>

                                    </div>

                                )}

                            </div>


                            <div className="profile-field">

                                <label>
                                    Email Address
                                </label>

                                {editing ? (

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                    />

                                ) : (

                                    <div className="profile-value">

                                        <HiOutlineEnvelope />

                                        <span>
                                            {email || "Not provided"}
                                        </span>

                                    </div>

                                )}

                            </div>

                        </div>


                        {error && (

                            <p className="profile-error">
                                {error}
                            </p>

                        )}


                        <div className="profile-actions">

                            {editing ? (

                                <>

                                    <button
                                        className="profile-cancel-btn"
                                        onClick={() => {

                                            setName(
                                                user?.name || ""
                                            );

                                            setEmail(
                                                user?.email || ""
                                            );

                                            setError("");

                                            setEditing(false);

                                        }}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        className="profile-save-btn"
                                        onClick={handleSave}
                                        disabled={saving}
                                    >

                                        {saving
                                            ? "Saving..."
                                            : "Save Changes"
                                        }

                                    </button>

                                </>

                            ) : (

                                <button
                                    className="profile-edit-btn"
                                    onClick={() => {

                                        setError("");

                                        setEditing(true);

                                    }}
                                >

                                    <HiOutlinePencil />

                                    Edit Profile

                                </button>

                            )}

                        </div>

                    </div>

                </div>

            </main>
{showSuccess && (

    <div className="success-overlay">

        <div className="success-modal">

            <button
                className="success-close"
                onClick={handleSuccessContinue}
            >
                <HiOutlineXMark />
            </button>


            <div className="success-icon">

                <HiOutlineCheckCircle />

            </div>


            <h2>
                Profile Updated!
            </h2>


            <p>
                {successMessage}
            </p>


            <button
                className="success-continue-btn"
                onClick={handleSuccessContinue}
            >
                Continue
            </button>

        </div>

    </div>

)}
        </div>

    );

}

export default Profile;