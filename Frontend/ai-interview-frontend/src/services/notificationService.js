import axios from "axios";

const API_URL = "https://intriq-h8tb.onrender.com/api/notifications";

export const getNotifications = async (token) => {

    const response = await axios.get(
        API_URL,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


export const getUnreadCount = async (token) => {

    const response = await axios.get(
        `${API_URL}/unread-count`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


export const markNotificationAsRead = async (
    id,
    token
) => {

    await axios.put(
        `${API_URL}/${id}/read`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

};


export const markAllNotificationsAsRead = async (
    token
) => {

    await axios.put(
        `${API_URL}/read-all`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

};