
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/interviews";

export async function getHistory(userId, token) {
    const response = await apiFetch(
        `${API}/history/${userId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch interview history");
    }

    return response.json();
}
