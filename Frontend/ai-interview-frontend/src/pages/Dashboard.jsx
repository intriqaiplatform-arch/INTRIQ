import "./../styles/dashboard.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import WelcomeSection from "../components/WelcomeSection";
import {
    HiOutlineChartBar,
    HiOutlineCalendarDays,
    HiOutlineChatBubbleLeftRight,
    HiOutlineFire
} from "react-icons/hi2";

import StatCard from "../components/StatCard";
import ProgressCard from "../components/ProgressCard";
import RecentInterviews from "../components/RecentInterviews";
import WeeklyGoal from "../components/WeeklyGoal";
import QuickActions from "../components/QuickActions";
import RecommendedLearning from "../components/RecommendedLearning";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
    getDashboardData,
    getRecentInterviews,
    getProgressData,
    getAllProgressData,
    getRecommendations
} from "../services/dashboardService";
import ProgressModal from "../components/ProgressModal";
import RecentInterviewsModal from "../components/RecentInterviewsModal";
import { getWeeklyGoal } from "../services/weeklyGoalService";
function Dashboard() {
const { token } = useAuth();
const user = JSON.parse(
    sessionStorage.getItem("user") ||
    localStorage.getItem("user")
);
const [dashboardData, setDashboardData] = useState(null);
const [recentInterviews, setRecentInterviews] = useState([]);
const [progressData, setProgressData] = useState([]);
const [allProgressData, setAllProgressData] = useState([]);
const [recommendations, setRecommendations] = useState([]);
const [showProgressModal, setShowProgressModal] = useState(false);
const [loading, setLoading] = useState(true);
const [showRecentModal, setShowRecentModal] = useState(false);
const [weeklyGoal, setWeeklyGoal] = useState(null);

useEffect(() => {

    async function loadDashboard() {

        try {

            const data = await getDashboardData(token);

            setDashboardData(data);

const recent = await getRecentInterviews(token);

setRecentInterviews(recent);

const progress = await getProgressData(token);

setProgressData(progress);
const allProgress = await getAllProgressData(token);

setAllProgressData(allProgress);
const recommendations =
    await getRecommendations(token);

setRecommendations(recommendations);
const goal = await getWeeklyGoal(
    user.id,
    token
);

setWeeklyGoal(goal);
        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    loadDashboard();

}, [token]);
if (loading) {

    return <h2>Loading dashboard...</h2>;

}
    return (

        <div className="dashboard">

            <Sidebar />

            <main className="dashboard-content">

                <Header />

                <div className="dashboard-body">

                    <WelcomeSection />

                   <section className="stats-section">

    <StatCard
        icon={<HiOutlineChartBar />}
        iconBg="#ECE9FF"
        title="Average Score"
        value={`${dashboardData.averageScore.toFixed(1)}%`}
        change={`↑ ${dashboardData.averageScoreIncrease}% this week`}
        changeColor="#22C55E"
    />

    <StatCard
        icon={<HiOutlineCalendarDays />}
        iconBg="#DDF7EA"
        title="Interviews Taken"
        value={dashboardData.interviewsTaken}
        change={`↑ ${dashboardData.interviewsThisWeek} this week`}
        changeColor="#22C55E"
    />

    <StatCard
        icon={<HiOutlineChatBubbleLeftRight />}
        iconBg="#FFF1DD"
        title="Questions Solved"
        value={dashboardData.questionsSolved}
        change={`↑ ${dashboardData.questionsSolvedThisWeek} this week`}
        changeColor="#22C55E"
    />

   <StatCard
    icon={<HiOutlineFire />}
    iconBg="#FFE4EC"
    title="Current Streak"
    value={`${dashboardData.currentStreak} Day${dashboardData.currentStreak === 1 ? "" : "s"}`}
    change={
        dashboardData.currentStreak > 0
            ? "🔥 Keep it up!"
            : "Start your streak today!"
    }
    changeColor="#F97316"
/>

</section>
<section className="middle-grid">

  <ProgressCard
    progress={progressData}
    onViewAll={() => setShowProgressModal(true)}
/>

 <RecentInterviews
    interviews={recentInterviews}
    onViewAll={() => setShowRecentModal(true)}
/>

    <WeeklyGoal weeklyGoal={weeklyGoal} />

</section>

                    <section className="bottom-grid">

    <QuickActions />

   <RecommendedLearning
    recommendations={recommendations}
/>

</section>
{showProgressModal && (

    <ProgressModal
        progress={allProgressData}
        onClose={() => setShowProgressModal(false)}
    />

)}
{showRecentModal && (

    <RecentInterviewsModal
        interviews={recentInterviews}
        onClose={() => setShowRecentModal(false)}
    />

)}
                </div>

            </main>

        </div>

    );

}

export default Dashboard;