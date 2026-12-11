import {
    HiOutlineBell,
    HiOutlineMagnifyingGlass,
    HiOutlineChevronDown,
    HiOutlineUserCircle,
    HiOutlineCog6Tooth,
    HiOutlineArrowRightOnRectangle
} from "react-icons/hi2";

import "./../styles/header.css";

import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";

import {
    getUnreadCount,
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
} from "../services/notificationService";


import { useNavigate } from "react-router-dom";

function Header() {
const { token, logout } = useAuth();

const [notifications, setNotifications] = useState([]);
const [searchQuery, setSearchQuery] = useState("");
const [unreadCount, setUnreadCount] = useState(0);

const [showNotifications, setShowNotifications] =
    useState(false);
    const [notificationsEnabled, setNotificationsEnabled] =
    useState(() => {
        return localStorage.getItem("notifications") !== "false";
    });
    const [showNotificationsDisabled, setShowNotificationsDisabled] =
    useState(false);
    const navigate = useNavigate();

const handleSearch = (e) => {

    if (e.key !== "Enter") {
        return;
    }

    const query =
        searchQuery.trim().toLowerCase();

    if (!query) {
        return;
    }

    const routes = {
        dashboard: "/dashboard",
        interview: "/interviews",
        interviews: "/interviews",
        resume: "/resume-review",
        "resume review": "/resume-review",
        analytics: "/analytics",
        history: "/mock-history",
        "mock history": "/mock-history",
        bookmarks: "/bookmarks",
        settings: "/settings",
        profile: "/profile"
    };

    const matchedRoute = Object.keys(routes).find(
        key => key.includes(query)
    );

    if (matchedRoute) {

        navigate(routes[matchedRoute]);

        setSearchQuery("");

    }

};
   
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const user = JSON.parse(
        sessionStorage.getItem("user") ||
        localStorage.getItem("user") ||
        "null"
    );

    const userName =
        user?.name ||
        user?.fullName ||
        user?.username ||
        "User";

  const handleLogout = async () => {

    await logout();

    navigate("/", {
        replace: true
    });

};
useEffect(() => {

    if (!token) {
        return;
    }

    const loadNotifications = async () => {

        try {

            const data =
                await getNotifications(token);

            setNotifications(data);

            const count =
                await getUnreadCount(token);

            setUnreadCount(count);

        } catch (error) {

            console.error(
                "Notification Error:",
                error
            );

        }

    };

    loadNotifications();

}, [token]);
useEffect(() => {

    const updateNotificationPreference = () => {

        const enabled =
            localStorage.getItem("notifications") !== "false";

        setNotificationsEnabled(enabled);

        if (!enabled) {
            setShowNotifications(false);
        }

    };

    window.addEventListener(
        "notificationsChanged",
        updateNotificationPreference
    );

    return () => {

        window.removeEventListener(
            "notificationsChanged",
            updateNotificationPreference
        );

    };

}, []);
    return (

        <header className="dashboard-header">

            <div className="header-left">


                <div className="search-container">

                    <HiOutlineMagnifyingGlass
                        className="search-icon"
                    />

                    <input
    type="text"
    placeholder="Search anything..."
    value={searchQuery}
    onChange={(e) =>
        setSearchQuery(e.target.value)
    }
    onKeyDown={handleSearch}
/>

                </div>

            </div>


            <div className="header-right">
{showNotifications && (

    <div className="notification-dropdown">

        <div className="notification-header">

            <h3>Notifications</h3>

           <button
    className="mark-all-read-btn"
    onClick={async () => {

        try {

            await markAllNotificationsAsRead(token);

            setNotifications([]);

            setUnreadCount(0);

        } catch (error) {

            console.error(
                "Failed to mark notifications as read:",
                error
            );

        }

    }}
>
    Mark all as read
</button>

        </div>


        <div className="notification-list">

            {notifications.length === 0 ? (

                <div className="no-notifications">

                    <p>No notifications yet.</p>

                </div>

            ) : (

                notifications.map(notification => (

                    <div
                        key={notification.id}
                        className={
                            notification.read
                                ? "notification-item"
                                : "notification-item unread"
                        }
                        onClick={async () => {

                            if (!notification.read) {

                                try {

                                    await markNotificationAsRead(
                                        notification.id,
                                        token
                                    );

                                    setNotifications(
                                        notifications.map(
                                            item =>
                                                item.id ===
                                                notification.id
                                                    ? {
                                                        ...item,
                                                        read: true
                                                    }
                                                    : item
                                        )
                                    );

                                    setUnreadCount(
                                        Math.max(
                                            unreadCount - 1,
                                            0
                                        )
                                    );

                                } catch (error) {

                                    console.error(error);

                                }

                            }

                        }}
                    >

                        <div className="notification-content">

                            <strong>
                                {notification.title}
                            </strong>

                            <p>
                                {notification.message}
                            </p>

                            <small>
                                {new Date(
                                    notification.createdAt
                                ).toLocaleString()}
                            </small>

                        </div>

                    </div>

                ))

            )}

        </div>

    </div>

)}
                <button
    className="notification-button"
    onClick={() => {

        if (!notificationsEnabled) {

            setShowNotifications(false);

            setShowNotificationsDisabled(true);

            setTimeout(() => {
                setShowNotificationsDisabled(false);
            }, 2500);

            return;

        }

        setShowNotificationsDisabled(false);

        setShowNotifications(
            !showNotifications
        );

    }}
>
    {showNotificationsDisabled && (

    <div className="notifications-disabled-message">

        <HiOutlineBell />

        <div>

            <strong>
                Notifications are off
            </strong>

            <p>
                Turn them on in Settings to receive updates.
            </p>

        </div>

    </div>

)}
    <HiOutlineBell />

    {unreadCount > 0 && (
        <span>{unreadCount}</span>
    )}

</button>


                <div className="profile-wrapper">

                    <button
                        className="profile-section"
                        onClick={() =>
                            setShowProfileMenu(
                                !showProfileMenu
                            )
                        }
                    >

                        <div className="profile-avatar">

                            <HiOutlineUserCircle />

                        </div>


                       <div className="profile-text">

    <h4>
        {userName}
    </h4>

</div>


                        <HiOutlineChevronDown
                            className={
                                showProfileMenu
                                    ? "dropdown-icon rotated"
                                    : "dropdown-icon"
                            }
                        />

                    </button>


                    {showProfileMenu && (

                        <div className="profile-dropdown">

                            <button
                                onClick={() =>
                                    navigate("/profile")
                                }
                            >

                                <HiOutlineUserCircle />

                                <span>
                                    Profile
                                </span>

                            </button>


                            <button
                                onClick={() =>
                                    navigate("/settings")
                                }
                            >

                                <HiOutlineCog6Tooth />

                                <span>
                                    Settings
                                </span>

                            </button>


                            <div className="dropdown-divider"></div>


                            <button
                                className="logout-dropdown"
                                onClick={handleLogout}
                            >

                                <HiOutlineArrowRightOnRectangle />

                                <span>
                                    Logout
                                </span>

                            </button>

                        </div>

                    )}

                </div>

            </div>

        </header>

    );

}

export default Header;