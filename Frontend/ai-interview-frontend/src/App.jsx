import "./styles/global.css";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";
import Signup from "./pages/Signup";
import Interviews from "./pages/Interviews";
import InterviewPage from "./pages/InterviewPage";
import InterviewLoadingPage from "./pages/InterviewLoadingPage";
import ResultsPage from "./pages/ResultsPage";
import ResumeReview from "./pages/ResumeReview";
import Analytics from "./pages/Analytics";
import MockHistory from "./pages/MockHistory";
import InterviewReport from "./pages/InterviewReport";
import Bookmarks from "./pages/Bookmarks";
import PracticeQuestion from "./pages/PracticeQuestion";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Features from "./pages/Features";
import ProtectedRoute from "./components/ProtectedRoute";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import OAuth2Callback from "./pages/OAuth2Callback";
import { useAuth } from "./context/AuthContext";
function App() {

    const { token } = useAuth();

    return (

        <Routes>

            {/* ================= PUBLIC PAGES ================= */}

            <Route
                path="/"
                element={<Home />}
            />
            <Route
    path="/features"
    element={<Features />}
/>
<Route
    path="/how-it-works"
    element={<HowItWorks />}
/>
<Route
    path="/about"
    element={<About />}
/>
            <Route
                path="/login"
                element={
                    token
                        ? <Navigate to="/dashboard" replace />
                        : <Login />
                }
            />

            <Route
                path="/signup"
                element={<Signup />}
            />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />

            <Route
                path="/verify-otp"
                element={<VerifyOtp />}
            />

            <Route
                path="/reset-password"
                element={<ResetPassword />}
            />


            {/* ================= PROTECTED PAGES ================= */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/interviews"
                    element={<Interviews />}
                />

                <Route
                    path="/interview/:interviewId"
                    element={<InterviewPage />}
                />

                <Route
                    path="/interview-loading/:interviewId"
                    element={<InterviewLoadingPage />}
                />

                <Route
                    path="/results/:interviewId"
                    element={<ResultsPage />}
                />

                <Route
                    path="/resume-review"
                    element={<ResumeReview />}
                />

                <Route
                    path="/analytics"
                    element={<Analytics />}
                />

                <Route
                    path="/mock-history"
                    element={<MockHistory />}
                />

                <Route
                    path="/report/:interviewId"
                    element={<InterviewReport />}
                />

                <Route
                    path="/bookmarks"
                    element={<Bookmarks />}
                />

                <Route
                    path="/practice-question"
                    element={<PracticeQuestion />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />


            </Route>
<Route
    path="/oauth2/callback"
    element={<OAuth2Callback />}
/>
        </Routes>
    );
}

export default App;