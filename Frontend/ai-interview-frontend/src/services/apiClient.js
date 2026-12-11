
const API_BASE_URL = "https://intriq-h8tb.onrender.com";

let refreshPromise = null;

async function refreshAccessToken() {
    if (!refreshPromise) {
        refreshPromise = (async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/auth/refresh`,
                    {
                        method: "POST",
                        credentials: "include"
                    }
                );

                if (response.status === 401) {
    const error = new Error("Session expired");
    error.sessionExpired = true;
    throw error;
}

if (!response.ok) {
    throw new Error("Authentication server is temporarily unavailable");
}

                const data = await response.json();

                const rememberMe =
                    localStorage.getItem("rememberMe") === "true";

                if (rememberMe) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("user", JSON.stringify(data));
                } else {
                    sessionStorage.setItem("token", data.token);
                    sessionStorage.setItem("user", JSON.stringify(data));
                }

                window.dispatchEvent(
                    new CustomEvent("auth:token-refreshed", {
                        detail: data
                    })
                );

                return data.token;

            } catch (error) {

    if (error.sessionExpired) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("rememberMe");

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        window.dispatchEvent(
            new Event("auth:session-expired")
        );
    }

    throw error;

            } finally {
                refreshPromise = null;
            }
        })();
    }

    return refreshPromise;
}

export async function apiFetch(url, options = {}) {
    const isRefreshRequest = url.includes("/api/auth/refresh");

    const makeRequest = async (accessToken) => {
        const headers = new Headers(options.headers || {});

        if (accessToken) {
            headers.set("Authorization", `Bearer ${accessToken}`);
        }

        return fetch(url, {
            ...options,
            headers,
            credentials: "include"
        });
    };

    const currentToken =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    let response = await makeRequest(currentToken);

    if (response.status !== 401 || isRefreshRequest) {
        return response;
    }

    const newToken = await refreshAccessToken();

    if (!newToken) {
        return response;
    }

    response = await makeRequest(newToken);

    return response;
}
