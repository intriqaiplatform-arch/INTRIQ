import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/interviews";

export const createInterview = async (data) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.post(
        `${API}/create`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const startInterview = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.post(
        `${API}/${interviewId}/start`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getRemainingTime = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.get(
        `${API}/${interviewId}/timer`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const finishInterview = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.post(
        `${API}/${interviewId}/finish`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getInterviewSummary = async (interviewId) => {

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    const response = await axios.get(
        `${API}/${interviewId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};
export async function getInterviewFeedback(interviewId, token){

    const response = await axios.get(

        `${API}/${interviewId}/feedback`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

}