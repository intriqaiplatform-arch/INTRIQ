import "./../styles/analytics.css";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import ScoreTrendChart from "../components/ScoreTrendChart";
import {

    getScoreHistory

} from "../services/analyticsService";
import {
    HiOutlineChartBar,
    HiOutlineTrophy,
    HiOutlineMicrophone,
    HiOutlineFire
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";
import { getAnalytics } from "../services/analyticsService";
import AIInsightsCard from "../components/AIInsightsCard";
import { getAIInsights } from "../services/analyticsService";
import RolePerformanceCard from "../components/RolePerformanceCard";
import { getRolePerformance } from "../services/analyticsService";
import DifficultyChart from "../components/DifficultyChart";
import AchievementsCard from "../components/AchievementsCard";
import SkillRadar from "../components/SkillRadar";
import { getSkillRadar } from "../services/analyticsService";
import { getAchievements } from "../services/analyticsService";
import {

    getDifficultyBreakdown

} from "../services/analyticsService";
import AILoading from "../components/AILoading";
function Analytics() {

    const { token } = useAuth();
    const [scoreHistory,setScoreHistory]=useState([]);
const [insights,setInsights]=useState([]);
const [rolePerformance, setRolePerformance] = useState([]);
const [achievements,setAchievements]=useState([]);
const [skillRadar, setSkillRadar] = useState([]);
const [

    difficulty,

    setDifficulty

] = useState([]);
    const user = JSON.parse(
        sessionStorage.getItem("user") ||
        localStorage.getItem("user")
    );

    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {

        async function loadAnalytics() {
const history = await getScoreHistory(
    user.id,
    token
);
const difficultyData =
    await getDifficultyBreakdown(
        user.id,
        token
    );

setDifficulty(
    difficultyData
);
try {

    const radar = await getSkillRadar(
        user.id,
        token
    );

    setSkillRadar(radar || []);

} catch (error) {

    console.log(
        "Skill radar unavailable:",
        error
    );

    setSkillRadar([]);

}
const achievementData =
await getAchievements(
    user.id,
    token
);

setAchievements(
    achievementData
);
const ai = await getAIInsights(
    user.id,
    token
);

setInsights(
    (ai?.insights || []).filter(
        insight =>
            insight &&
            typeof insight === "string" &&
            insight.trim() !== ""
    )
);
const roles = await getRolePerformance(
    user.id,
    token
);

setRolePerformance(roles);
setScoreHistory(history);
            const data = await getAnalytics(
                user.id,
                token
            );

            setAnalytics(data);

        }

        loadAnalytics();

    }, []);

    if (!analytics) {

    return <AILoading />;

}

    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="dashboard-body">

                    <h1 className="analytics-title">

                        Analytics

                    </h1>

                    <p className="analytics-subtitle">

                        Track your interview performance.

                    </p>

                    

                      <div className="analytics-grid">

    {/* ================= SCORE TREND ================= */}

    {scoreHistory && scoreHistory.length > 0 ? (

        <ScoreTrendChart
            data={scoreHistory}
        />

    ) : (

        <div className="analytics-empty-card">

            <div className="analytics-empty-icon">
                📈
            </div>

            <h2>
                Interview Score Trend
            </h2>

            <p>
                Complete your first interview to see
                your score trend here.
            </p>

        </div>

    )}


    <div className="analytics-side">

        {/* ================= ROLE PERFORMANCE ================= */}

        {rolePerformance && rolePerformance.length > 0 ? (

            <RolePerformanceCard
                data={rolePerformance}
            />

        ) : (

            <div className="analytics-empty-card">

                <div className="analytics-empty-icon">
                    🎯
                </div>

                <h2>
                    Performance by Role
                </h2>

                <p>
                    Complete an interview to start
                    tracking your performance by role.
                </p>

            </div>

        )}


        {/* ================= DIFFICULTY ================= */}

        {difficulty && difficulty.length > 0 ? (

            <DifficultyChart
                data={difficulty}
            />

        ) : (

            <div className="analytics-empty-card">

                <div className="analytics-empty-icon">
                    📊
                </div>

                <h2>
                    Difficulty Breakdown
                </h2>

                <p>
                    Complete an interview to see your
                    performance across difficulty levels.
                </p>

            </div>

        )}

    </div>

</div>

<AIInsightsCard
    insights={insights}
/>
<AchievementsCard
    achievements={achievements}
/>
<SkillRadar data={skillRadar} />

                    

                </div>

            </main>

        </div>

    );

}

export default Analytics;