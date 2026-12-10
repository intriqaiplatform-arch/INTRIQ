import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/weekly-goal";

export async function getWeeklyGoal(userId, token) {

    const response = await axios.get(
        `${API}/${userId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}


export async function saveWeeklyGoal(
    userId,
    goalData,
    token
) {

    const response = await axios.put(
        `${API}/${userId}`,
        goalData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}