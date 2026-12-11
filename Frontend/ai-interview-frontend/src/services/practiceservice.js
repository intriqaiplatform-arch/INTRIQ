
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/practice";

export async function getPracticeFeedback(question, answer, token) {
    const response = await apiFetch(`${API}/feedback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            question,
            answer
        })
    });

    if (!response.ok) {
        throw new Error("Failed to get practice feedback");
    }

    return response.json();
}
