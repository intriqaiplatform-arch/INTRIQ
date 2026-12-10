const API_URL = "https://intriq-h8tb.onrender.com/api/auth";

export async function loginUser(email, password) {

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Invalid email or password");
    }

    return data;
}