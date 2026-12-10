import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/resume";

export const uploadResume = async (file, userId, token) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await axios.post(

        `${API}/upload/${userId}`,

        formData,

        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
        }

    );

    return response.data;

};