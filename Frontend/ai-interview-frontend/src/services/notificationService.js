
import { apiFetch } from "./apiClient";

const API_URL = "https://intriq-h8tb.onrender.com/api/notifications";

export const getNotifications = async (token) => {
    const response = await apiFetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch notifications");
    }

    return response.json();
};

export const getUnreadCount = async (token) => {
    const response = await apiFetch(`${API_URL}/unread-count`);

    if (!response.ok) {
        throw new Error("Failed to fetch unread count");
    }

    return response.json();
};

export const markNotificationAsRead = async (id, token) => {
    const response = await apiFetch(`${API_URL}/${id}/read`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    if (!response.ok) {
        throw new Error("Failed to mark notification as read");
    }
};

export const markAllNotificationsAsRead = async (token) => {
    const response = await apiFetch(`${API_URL}/read-all`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    if (!response.ok) {
        throw new Error("Failed to mark all notifications as read");
    }
};
