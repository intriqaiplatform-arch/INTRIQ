import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/interviews";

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