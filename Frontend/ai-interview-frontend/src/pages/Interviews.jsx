import "./../styles/interviews.css";
import InterviewCard from "../components/InterviewCard";
import InterviewSetupModal from "../components/InterviewSetupModal";
import interviews from "../data/interviews";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecommendedCard from "../components/RecommendedCard";
import { useEffect } from "react";
import {
    Gamepad2,
    Coffee,
    Code2
} from "lucide-react";

function Interviews() {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
const [selectedInterview, setSelectedInterview] = useState(null);
const [recommendedInterviews, setRecommendedInterviews] = useState([]);
const openInterview = (title) => {

    const interview = interviews.find(
        item => item.title === title
    );

    if (!interview) return;

    setSelectedInterview(interview);

    const recommendations = interviews.filter(item =>
        interview.recommended.includes(item.title)
    );

    setRecommendedInterviews(recommendations);
    localStorage.setItem(
    "lastInterview",
    interview.title
);

    setShowModal(true);

};
    const filteredInterviews = interviews.filter((interview) => {

    const matchesCategory =
        selectedCategory === "All" ||
        interview.category === selectedCategory;

    const matchesSearch =
        interview.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;

});
useEffect(() => {

    const lastInterview =
        localStorage.getItem("lastInterview");

    let currentInterview = interviews.find(
        item => item.title === lastInterview
    );

    if (!currentInterview) {

        currentInterview = interviews.find(
            item => item.title === "Java Developer"
        );

    }

    const recommendations = interviews.filter(item =>
        currentInterview.recommended.includes(item.title)
    );

    setRecommendedInterviews(recommendations);

}, []);
   return (

    <div className="dashboard">

        <Sidebar />

        <main className="dashboard-content">

            <Header />

            <div className="dashboard-body">

                <div className="interviews-page">

                    <div className="interviews-header">

                        <div>

                            <h1>Interviews</h1>

                            <p>
                                Prepare for AI-powered interviews tailored to your career goals.
                            </p>

                        </div>

                        <div className="interview-search">

                           <input
    type="text"
    placeholder="Search interview roles..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
/>
                        </div>

                    </div>

                    <div className="recommended-section">

                        <div className="section-title">

                            <h2>Recommended</h2>

                            <span>Based on your interests</span>

                        </div>

                      <div className="recommended-grid">

 {recommendedInterviews.map((interview) => (

    <RecommendedCard
        key={interview.title}
        title={interview.title}
        description={interview.description}
        icon={interview.icon}
        onClick={() => openInterview(interview.title)}
    />

))}

</div>

                    </div>

                    <div className="category-section">

                       <button
    className={selectedCategory === "All" ? "active" : ""}
    onClick={() => setSelectedCategory("All")}
>
    All
</button>

<button
    className={selectedCategory === "Development" ? "active" : ""}
    onClick={() => setSelectedCategory("Development")}
>
    Development
</button>

<button
    className={selectedCategory === "Game" ? "active" : ""}
    onClick={() => setSelectedCategory("Game")}
>
    Game
</button>

<button
    className={selectedCategory === "Data" ? "active" : ""}
    onClick={() => setSelectedCategory("Data")}
>
    Data
</button>

<button
    className={selectedCategory === "Design" ? "active" : ""}
    onClick={() => setSelectedCategory("Design")}
>
    Design
</button>

<button
    className={selectedCategory === "QA" ? "active" : ""}
    onClick={() => setSelectedCategory("QA")}
>
    QA
</button>

                    </div>

                    <div className="roles-section">

                        <h2>Interview Roles</h2>

                        <div className="roles-grid">


{filteredInterviews.length > 0 ? (

    filteredInterviews.map((interview) => (

       <InterviewCard
    key={interview.title}
    interview={interview}
    onStart={(interview) => {
        setSelectedInterview(interview);
        setShowModal(true);
    }}
/>

    ))

) : (

    <div className="no-results">

        <h3>No interview roles found</h3>

        <p>Try a different keyword or category.</p>

    </div>

)}

                        </div>

                    </div>

                </div>

            </div>

        </main>
        {showModal && (

    <InterviewSetupModal
        interview={selectedInterview}
        onClose={() => setShowModal(false)}
        onStart={(response) => {

    setShowModal(false);

    navigate(`/interview-loading/${response.interviewId}`);

}}
    />

)}

    </div>

);
}

export default Interviews;