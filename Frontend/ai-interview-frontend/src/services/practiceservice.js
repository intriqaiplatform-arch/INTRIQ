import axios from "axios";

const API = "http://localhost:8080/api/practice";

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