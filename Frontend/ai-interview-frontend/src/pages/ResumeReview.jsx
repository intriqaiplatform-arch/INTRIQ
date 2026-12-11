import "./../styles/resumeReview.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { uploadResume } from "../services/resumeService";
import ResumeScoreCard from "../components/ResumeScoreCard";
import ResumeMetrics from "../components/ResumeMetrics";
import SkillsCard from "../components/SkillsCard";
import StrengthCard from "../components/StrengthCard";
import SuggestionCard from "../components/SuggestionCard";
function ResumeReview() {

    const [selectedFile, setSelectedFile] = useState(null);
    const [review, setReview] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
const { token } = useAuth();

const user = JSON.parse(
    sessionStorage.getItem("user") ||
    localStorage.getItem("user")
);
console.log("User object:", user);
console.log("Session user:", sessionStorage.getItem("user"));
console.log("Local user:", localStorage.getItem("user"));


    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="dashboard-body">

                    <div className="resume-page">

                        <h1>Resume Review</h1>

                        <p>
                            Upload your resume and receive AI-powered ATS analysis.
                        </p>

                        <div className="upload-card">

                            <div className="upload-icon">
                                📄
                            </div>

                            <h2>Upload Resume</h2>

                            <p>
                                PDF, DOC or DOCX
                            </p>

                            <input
    id="resume-upload"
    type="file"
    accept=".pdf,.doc,.docx"
    hidden
   onChange={(e) => {

    setSelectedFile(e.target.files[0]);

    setError("");

}}
/>

<label
    htmlFor="resume-upload"
    className="upload-button"
>
    Browse Resume
</label>

                            <div className="selected-file">
                                {
    error && (

        <p className="resume-error">

            {error}

        </p>

    )
}

    {

        selectedFile ?

        <>

            <h3>{selectedFile.name}</h3>

            <p>
                {(selectedFile.size / 1024).toFixed(1)} KB
            </p>

            <span className="ready">
                ✓ Ready for Analysis
            </span>

        </>

        :

        <p>No file selected</p>

    }

</div>
                         <button
    disabled={loading}
    onClick={async () => {

        if (!selectedFile) {

            setError("Please upload a resume before analysis.");

            return;

        }

        setError("");

        setLoading(true);

        try {

            const response = await uploadResume(
    selectedFile,
    user.id,
    token
);

console.log("Resume analysis response:", response);
console.log("Response type:", typeof response);

let parsedResponse = response;

if (typeof response === "string") {

    console.log("Response is string. Cleaning AI response...");

    let cleanedResponse = response
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    console.log("Cleaned response:", cleanedResponse);

    parsedResponse = JSON.parse(cleanedResponse);
}

console.log("Parsed resume review:", parsedResponse);

setReview(parsedResponse);
setLoading(false);

        } catch (error) {

            console.error(error);

            setLoading(false);

          if (error.response) {
    alert(JSON.stringify(error.response.data, null, 2));
} else {
    alert(error.message || "Something went wrong. Please try again.");
}

        }

    }}
>
{

    loading &&

    <span className="loader"></span>

}
    {

        loading

            ? "Analyzing Resume..."

            : "Analyze Resume"

    }

</button>
{
    review && (

        <div className="review-top">

            <ResumeScoreCard
                score={review.overallScore}
            />

            <ResumeMetrics
                review={review}
            />

        </div>

    )
}
{

    review && (

        <div className="skills-row">

            <SkillsCard
    title="Skills Found"
    skills={review.skillsFound || []}
    type="found"
/>

<SkillsCard
    title="Missing Skills"
    skills={review.missingSkills || []}
    type="missing"
/>
        </div>

    )

}
{
    review && (

        <div className="strength-row">

           <StrengthCard
    title="Strengths"
    items={review.strengths || []}
    type="strength"
/>

<StrengthCard
    title="Needs Improvement"
    items={review.weaknesses || []}
    type="weakness"
/>

        </div>

    )
}
{
    review && (

       <SuggestionCard
    suggestions={review.suggestions || []}
/>

    )
}
                        </div>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default ResumeReview;