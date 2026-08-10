import "./../styles/bookmarks.css";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { useAuth } from "../context/AuthContext";

import {
    getBookmarks,
    deleteBookmark
} from "../services/bookmarkService";
import { useNavigate } from "react-router-dom";
function Bookmarks(){
const navigate = useNavigate();
    const { token } = useAuth();

    const user = JSON.parse(

        sessionStorage.getItem("user") ||

        localStorage.getItem("user")

    );

    const [bookmarks,setBookmarks]=useState([]);

    useEffect(()=>{

        async function loadBookmarks(){

            const data = await getBookmarks(

                user.id,

                token

            );

            setBookmarks(data);

        }

        loadBookmarks();

    },[]);
const handleRemove = async (bookmarkId) => {

    try {

        await deleteBookmark(bookmarkId, token);

        setBookmarks(prev =>
            prev.filter(bookmark => bookmark.id !== bookmarkId)
        );

    } catch (error) {

        console.error(error);

    }

};
    return(

        <div className="dashboard">

            <Sidebar/>

            <main className="dashboard-content">

                <Header/>

                <div className="dashboard-body">

                    <h1 className="bookmark-title">

                        ⭐ Bookmarked Questions

                    </h1>

                    <p className="bookmark-subtitle">

                        Review and practice your saved interview questions.

                    </p>

                    {

                        bookmarks.length===0

                        ?

                        <div className="empty-bookmarks">

                            <h2>

                                No Bookmarks Yet

                            </h2>

                            <p>

                                Bookmark interview questions to revisit them later.

                            </p>

                        </div>

                        :

                        bookmarks.map(bookmark=>(

                            <div

                                key={bookmark.id}

                                className="bookmark-card"

                            >

                                <h2>

                                    {bookmark.question}

                                </h2>

                               

    <div className="bookmark-info">

        <div className="info-item">

            <span className="info-label">

                Role

            </span>

            <span className="info-value">

                {bookmark.role}

            </span>

        </div>

        <div className="info-item">

            <span className="info-label">

                Saved

            </span>

            <span className="info-value">

                {bookmark.savedAt}

            </span>

        </div>

    </div>

    <div className="bookmark-footer">

        <span
            className={`difficulty ${bookmark.difficulty.toLowerCase()}`}
        >

            {bookmark.difficulty}

        </span>

        <div className="bookmark-actions">

            <button
    className="practice-btn"

    onClick={() =>

        navigate(

            "/practice-question",

            {

                state: {

                    bookmark

                }

            }

        )

    }

>

    Practice Again

</button>

            <button
    className="remove-btn"
    onClick={() => handleRemove(bookmark.id)}
>

    Remove

</button>

        </div>

    </div>

</div>

                             
                           

                        ))

                    }

                </div>

            </main>

        </div>

    );

}

export default Bookmarks;