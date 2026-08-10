import "./../styles/settings.css";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import {
    HiOutlineBell,
   
    HiOutlineAdjustmentsHorizontal,
    HiOutlineShieldCheck
} from "react-icons/hi2";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState(() => {
        return localStorage.getItem("notifications") !== "false";
    });

    

   

    
   const handleNotifications = () => {

    const newValue = !notifications;

    setNotifications(newValue);

    localStorage.setItem(
        "notifications",
        newValue
    );

    window.dispatchEvent(
        new Event("notificationsChanged")
    );

};


    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="settings-page">

                    <div className="settings-header">

                        <h1>Settings</h1>

                        <p>
                            Manage your preferences and account settings.
                        </p>

                    </div>


                    <div className="settings-card">

                        <div className="settings-card-header">

                            <div>

                                <h2>Preferences</h2>

                                <p>
                                    Customize your interview experience.
                                </p>

                            </div>

                            <HiOutlineAdjustmentsHorizontal />

                        </div>


                        {/* Notifications */}

                        <div className="setting-row">

                            <div className="setting-info">

                                <div className="setting-icon">

                                    <HiOutlineBell />

                                </div>

                                <div>

                                    <h3>
                                        Notifications
                                    </h3>

                                    <p>
                                        Receive interview reminders and updates.
                                    </p>

                                </div>

                            </div>


                            <button
                                className={
                                    notifications
                                        ? "toggle active"
                                        : "toggle"
                                }
                                onClick={handleNotifications}
                            >

                                <span></span>

                            </button>

                        </div>

                    </div>


                    {/* Security */}

                    <div className="settings-card">

                        <div className="settings-card-header">

                            <div>

                                <h2>Security</h2>

                                <p>
                                    Keep your account secure.
                                </p>

                            </div>

                            <HiOutlineShieldCheck />

                        </div>


                        <div className="security-row">

                            <div>

                                <h3>
                                    Password
                                </h3>

                                <p>
                                    Update your account password.
                                </p>

                            </div>

                            <button
    className="settings-secondary-btn"
    onClick={() => navigate("/reset-password")}
>
    Change Password
</button>

                        </div>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default Settings;