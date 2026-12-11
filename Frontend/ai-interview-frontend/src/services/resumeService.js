
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/resume";

export const uploadResume = async (file, userId, token) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await apiFetch(
        `${API}/upload/${userId}`,
        {
            method: "POST",
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error("Failed to upload resume");
    }

    return response.json();
};
