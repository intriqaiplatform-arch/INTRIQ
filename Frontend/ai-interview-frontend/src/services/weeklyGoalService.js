
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/weekly-goal";

export async function getWeeklyGoal(userId, token) {
    const response = await apiFetch(`${API}/${userId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch weekly goal");
    }

    return response.json();
}

export async function saveWeeklyGoal(userId, goalData, token) {
    const response = await apiFetch(`${API}/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(goalData)
    });

    if (!response.ok) {
        throw new Error("Failed to save weekly goal");
    }

    return response.json();
}
