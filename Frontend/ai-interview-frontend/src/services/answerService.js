
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/answers";

export const submitAnswer = async (data) => {
    const response = await apiFetch(`${API}/submit`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to submit answer");
    }

    return response.text();
};

export const getAnswer = async (questionId) => {
    const response = await apiFetch(
        `${API}/question/${questionId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch answer");
    }

    return response.text();
};

export const getResults = async (interviewId) => {
    const response = await apiFetch(
        `${API}/results/${interviewId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch results");
    }

    return response.json();
};
