
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/analytics";

async function getData(url, errorMessage) {
    const response = await apiFetch(url);

    if (!response.ok) {
        throw new Error(errorMessage);
    }

    return response.json();
}

export async function getAnalytics(userId, token) {
    return getData(
        `${API}/${userId}`,
        "Failed to fetch analytics"
    );
}

export async function getScoreHistory(userId, token) {
    return getData(
        `${API}/score-history/${userId}`,
        "Failed to fetch score history"
    );
}

export async function getAIInsights(userId, token) {
    return getData(
        `${API}/insights/${userId}`,
        "Failed to fetch AI insights"
    );
}

export async function getRolePerformance(userId, token) {
    return getData(
        `${API}/role-performance/${userId}`,
        "Failed to fetch role performance"
    );
}

export async function getDifficultyBreakdown(userId, token) {
    return getData(
        `${API}/difficulty-breakdown/${userId}`,
        "Failed to fetch difficulty breakdown"
    );
}

export async function getAchievements(userId, token) {
    return getData(
        `${API}/achievements/${userId}`,
        "Failed to fetch achievements"
    );
}

export async function getSkillRadar(userId, token) {
    return getData(
        `${API}/skill-radar/${userId}`,
        "Failed to fetch skill radar"
    );
}
