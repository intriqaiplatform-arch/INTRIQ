
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/interviews";

export const createInterview = async (data) => {
    const response = await apiFetch(`${API}/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to create interview");
    }

    return response.json();
};

export const startInterview = async (interviewId) => {
    const response = await apiFetch(`${API}/${interviewId}/start`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    if (!response.ok) {
        throw new Error("Failed to start interview");
    }

    return response.text();
};

export const getRemainingTime = async (interviewId) => {
    const response = await apiFetch(`${API}/${interviewId}/timer`);

    if (!response.ok) {
        throw new Error("Failed to get remaining time");
    }

    return response.json();
};

export const finishInterview = async (interviewId) => {
    const response = await apiFetch(`${API}/${interviewId}/finish`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    if (!response.ok) {
        throw new Error("Failed to finish interview");
    }

    return response.json();
};

export const getInterviewSummary = async (interviewId) => {
    const response = await apiFetch(`${API}/${interviewId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch interview summary");
    }

    return response.json();
};

export async function getInterviewFeedback(interviewId, token) {
    const response = await apiFetch(`${API}/${interviewId}/feedback`);

    if (!response.ok) {
        throw new Error("Failed to fetch interview feedback");
    }

    return response.json();
}
