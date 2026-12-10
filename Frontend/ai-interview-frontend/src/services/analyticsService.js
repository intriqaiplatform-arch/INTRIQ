import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/analytics";

export async function getAnalytics(userId, token) {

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
export async function getScoreHistory(
    userId,
    token
){

    const response = await axios.get(

        `${API}/score-history/${userId}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}
export async function getAIInsights(userId, token){

    const response = await axios.get(

        `${API}/insights/${userId}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}
export async function getRolePerformance(userId, token){

    const response = await axios.get(

        `${API}/role-performance/${userId}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}
export async function getDifficultyBreakdown(userId, token){

    const response = await axios.get(

        `${API}/difficulty-breakdown/${userId}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}
export async function getAchievements(userId, token){

    const response = await axios.get(

        `${API}/achievements/${userId}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}
export async function getSkillRadar(userId, token) {

    const response = await axios.get(

        `${API}/skill-radar/${userId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

}