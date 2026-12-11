
import { apiFetch } from "./apiClient";

const API = "https://intriq-h8tb.onrender.com/api/bookmarks";

export async function saveBookmark(data, token) {
    const response = await apiFetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to save bookmark");
    }

    return response.json();
}

export async function getBookmarks(userId, token) {
    const response = await apiFetch(`${API}/${userId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch bookmarks");
    }

    return response.json();
}

export async function deleteBookmark(bookmarkId, token) {
    const response = await apiFetch(`${API}/${bookmarkId}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete bookmark");
    }

    return response.json();
}
