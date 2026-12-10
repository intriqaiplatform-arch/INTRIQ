import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/practice";

export async function getPracticeFeedback(
    question,
    answer,
    token
){

    const response = await axios.post(

        `${API}/feedback`,

        {

            question,

            answer

        },

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}