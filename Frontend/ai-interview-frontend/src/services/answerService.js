import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/answers";

export const submitAnswer = async (data) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.post(
        `${API}/submit`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getAnswer = async (questionId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.get(
        `${API}/question/${questionId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getResults = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.get(
        `${API}/results/${interviewId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};