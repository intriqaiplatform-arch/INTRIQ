import "./../styles/interviewReport.css";

import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { useAuth } from "../context/AuthContext";

import { getInterviewSummary } from "../services/interviewService";
import {
    CircularProgressbar,
    buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";
import AIFeedbackCard from "../components/AIFeedbackCard";
import { getInterviewFeedback } from "../services/interviewService";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";
function InterviewReport() {

    const { interviewId } = useParams();

    const { token } = useAuth();

    const [report, setReport] = useState(null);
    const reportRef = useRef(null);
    const [feedback,setFeedback]=useState([]);

    useEffect(() => {

        async function loadReport() {

            const data = await getInterviewSummary(
    interviewId
);

const ai = await getInterviewFeedback(
    interviewId,
    token
);

setReport(data);

setFeedback(ai.feedback);

        }

        loadReport();

    }, []);

    if (!report) {

        return <h2>Loading Report...</h2>;

    }
const downloadPDF = async () => {

    const canvas = await html2canvas(

        reportRef.current,

        {
            scale: 2,
            useCORS: true
        }

    );

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF(

        "p",

        "mm",

        "a4"

    );

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =

        (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(

        imgData,

        "PNG",

        0,

        0,

        pdfWidth,

        pdfHeight

    );

    pdf.save(

        "Interview_Report.pdf"

    );

};
    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

              <div
    className="dashboard-body"
    ref={reportRef}
>

    <h1 className="report-title">

        Interview Report

    </h1>

    <p className="report-subtitle">

        Review your interview performance.

    </p>
    <div className="score-section">

    <div className="score-circle">

        <CircularProgressbar

            value={report.percentage}

            text={`${Math.round(report.percentage)}%`}

            styles={buildStyles({

                pathColor: "#6D5DF6",

                textColor: "#20253A",

                trailColor: "#ECEAFB"

            })}

        />

    </div>

    <div>

        <h2>

            Overall Performance

        </h2>

        <p>

            Based on your latest interview.

        </p>

    </div>

</div>
<button
    className="download-btn"
    onClick={downloadPDF}
>

    ⬇ Download Report

</button>

    <div className="report-grid">
    

        <div className="report-card">

            <h3>Role</h3>

            <p>{report.role}</p>

        </div>

        <div className="report-card">

            <h3>Difficulty</h3>

            <p>{report.difficulty}</p>

        </div>

        <div className="report-card">

            <h3>Score</h3>

            <p>{report.percentage}%</p>

        </div>

        <div className="report-card">

            <h3>Questions</h3>

            <p>{report.questionCount}</p>

        </div>

        <div className="report-card">

            <h3>Correct</h3>

            <p>{report.correctAnswers}</p>

        </div>

        <div className="report-card">

            <h3>Wrong</h3>

            <p>{report.wrongAnswers}</p>

        </div>

        <div className="report-card">

            <h3>Duration</h3>

            <p>{report.duration} mins</p>

        </div>

    </div>
        <AIFeedbackCard

    feedback={feedback}

/>

</div>

            </main>

        </div>

    );

}

export default InterviewReport;