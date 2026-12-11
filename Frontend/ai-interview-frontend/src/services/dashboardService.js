
import { apiFetch } from "./apiClient";

const API_URL = "https://intriq-h8tb.onrender.com/api/dashboard";

export async function getDashboardData(token) {
    const response = await apiFetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
    }

    return response.json();
}

export async function getRecentInterviews(token) {
    const response = await apiFetch(`${API_URL}/recent`);

    if (!response.ok) {
        throw new Error("Failed to fetch recent interviews");
    }

    return response.json();
}

export const getProgressData = async (token) => {
    const response = await apiFetch(`${API_URL}/progress`);

    if (!response.ok) {
        throw new Error("Failed to fetch progress data");
    }

    return response.json();
};

export const getAllProgressData = async (token) => {
    const response = await apiFetch(`${API_URL}/progress/all`);

    if (!response.ok) {
        throw new Error("Failed to fetch all progress data");
    }

    return response.json();
};

export async function getRecommendations(token) {
    const response = await apiFetch(`${API_URL}/recommendations`);

    if (!response.ok) {
        throw new Error("Failed to fetch recommendations");
    }

    return response.json();
}
