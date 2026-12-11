
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/questions";

export const getQuestions = async (interviewId) => {
    const response = await apiFetch(
        `${API}/interview/${interviewId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch questions");
    }

    return response.json();
};

export const generateQuestions = async (interviewId) => {
    const response = await apiFetch(
        `${API}/generate/${interviewId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({})
        }
    );

    if (!response.ok) {
        throw new Error("Failed to generate questions");
    }

    return response.json();
};
