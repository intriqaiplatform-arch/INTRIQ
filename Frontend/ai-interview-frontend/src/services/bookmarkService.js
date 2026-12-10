import axios from "axios";

const API = "https://intriq-h8tb.onrender.com/api/bookmarks";

export async function saveBookmark(data, token){

    const response = await axios.post(

        API,

        data,

        {
            headers:{
                Authorization:`Bearer ${token}`
            }
        }

    );

    return response.data;

}

export async function getBookmarks(userId, token){

    const response = await axios.get(

        `${API}/${userId}`,

        {
            headers:{
                Authorization:`Bearer ${token}`
            }
        }

    );

    return response.data;

}

export async function deleteBookmark(bookmarkId, token) {

    const response = await axios.delete(

        `https://intriq-h8tb.onrender.com/api/bookmarks/${bookmarkId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

}