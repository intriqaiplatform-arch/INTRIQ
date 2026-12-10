import axios from "axios";
const API_URL = "https://intriq-h8tb.onrender.com/api/dashboard";

export async function getDashboardData(token) {

    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
    }

    return response.json();
}
export async function getRecentInterviews(token) {

    const response = await fetch(
        "https://intriq-h8tb.onrender.com/api/dashboard/recent",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch recent interviews");
    }

    return response.json();
}
export const getProgressData = async (token) => {

    const response = await axios.get(
        "https://intriq-h8tb.onrender.com/api/dashboard/progress",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};
export const getAllProgressData = async (token) => {

    const response = await axios.get(
        "https://intriq-h8tb.onrender.com/api/dashboard/progress/all",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};
export async function getRecommendations(token) {

    const response = await fetch(
        "https://intriq-h8tb.onrender.com/api/dashboard/recommendations",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to fetch recommendations"
        );
    }

    return response.json();
}