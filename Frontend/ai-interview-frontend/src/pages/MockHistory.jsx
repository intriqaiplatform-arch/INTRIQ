import "./../styles/mockHistory.css";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { useAuth } from "../context/AuthContext";

import { getHistory } from "../services/historyService";
import { useNavigate } from "react-router-dom";

function MockHistory() {

    const { token } = useAuth();
    const navigate = useNavigate();

    const user = JSON.parse(

        sessionStorage.getItem("user") ||

        localStorage.getItem("user")

    );

    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    useEffect(() => {

        async function loadHistory() {

            const data = await getHistory(

                user.id,

                token

            );

            setHistory(data);

        }

        loadHistory();

    }, []);

    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="dashboard-body">

                    <h1 className="history-title">

                        Interview History

                    </h1>

                    <p className="history-subtitle">

                        Review all your previous interview sessions.

                    </p>
                    <input

    type="text"

    placeholder="🔍 Search by role..."

    className="history-search"

    value={search}

    onChange={(e) => setSearch(e.target.value)}

/>
<div className="history-filters">

    <button
        className={filter === "All" ? "active-filter" : ""}
        onClick={() => setFilter("All")}
    >
        All
    </button>

    <button
        className={filter === "Easy" ? "active-filter" : ""}
        onClick={() => setFilter("Easy")}
    >
        Easy
    </button>

    <button
        className={filter === "Medium" ? "active-filter" : ""}
        onClick={() => setFilter("Medium")}
    >
        Medium
    </button>

    <button
        className={filter === "Hard" ? "active-filter" : ""}
        onClick={() => setFilter("Hard")}
    >
        Hard
    </button>

</div>

                    {

                        history

.filter((item) =>

    item.role
        .toLowerCase()
        .includes(search.toLowerCase())

)

.filter((item) =>

    filter === "All"

        ? true

        : item.difficulty === filter

)

.map((item) => (

    <div

        key={item.id}

        className="history-card"

    >

        <div className="history-left">

            <h2>{item.role}</h2>

            <p>{item.date}</p>

        </div>

        <div>

            <span

                className={`difficulty ${item.difficulty.toLowerCase()}`}

            >

                {item.difficulty}

            </span>

        </div>

        <div className="history-score">

            {item.score}%

        </div>

        <div className="history-duration">

            ⏱ {item.duration} mins

        </div>

      <button

    className="report-btn"

    onClick={() =>

        navigate(`/report/${item.id}`)

    }

>

    View Report →

</button>

    </div>

))

                    }

                </div>

            </main>

        </div>

    );

}

export default MockHistory;