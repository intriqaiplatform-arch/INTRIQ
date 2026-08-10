import axios from "axios";

const API = "http://localhost:8080/api/interviews";

export async function getHistory(userId, token) {

    const response = await axios.get(

        `${API}/history/${userId}`,

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    return response.data;

}