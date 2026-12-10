import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/questions";

export const getQuestions = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.get(
        `${API}/interview/${interviewId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const generateQuestions = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.post(
        `${API}/generate/${interviewId}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};