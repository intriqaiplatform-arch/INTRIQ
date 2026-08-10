import "./../styles/weeklygoal.css";

import {
    HiOutlineCalendarDays,
    HiOutlineCheckCircle,
    HiOutlineXMark
} from "react-icons/hi2";

import { useEffect, useState } from "react";
import { saveWeeklyGoal } from "../services/weeklyGoalService";
import { useAuth } from "../context/AuthContext";
function WeeklyGoal({ weeklyGoal }) {
const { token } = useAuth();
const user = JSON.parse(
    sessionStorage.getItem("user") ||
    localStorage.getItem("user")
);
    const [showModal, setShowModal] = useState(false);

    const [weeklyTarget, setWeeklyTarget] = useState(
        weeklyGoal?.target || 5
    );

    const [selectedDays, setSelectedDays] = useState([]);

    const [practiceTime, setPracticeTime] = useState("19:00");


    // REAL DATA FROM BACKEND

    const completedInterviews =
        weeklyGoal?.completed || 0;

    const percentage =
        weeklyGoal?.percentage || 0;

    const remaining =
        weeklyGoal?.remaining || 0;


    const days = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ];


    const toggleDay = (day) => {

        setSelectedDays((current) => {

            if (current.includes(day)) {

                return current.filter(
                    selected => selected !== day
                );

            }

            return [...current, day];

        });

    };


   const saveSchedule = async () => {

    try {

        const schedule = {

            target: weeklyTarget,

            days: selectedDays.join(","),

            practiceTime: practiceTime

        };

        await saveWeeklyGoal(
            user.id,
            schedule,
            token
        );

      
        setShowModal(false);

        window.location.reload();

    } catch (error) {

        console.error(
            "Failed to save weekly goal:",
            error
        );

        alert("Failed to save your weekly goal.");

    }

   };



    const formatTime = (time) => {

        if (!time) {
            return "";
        }

        const [hours, minutes] = time.split(":");

        const date = new Date();

        date.setHours(
            Number(hours),
            Number(minutes)
        );

        return date.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
        });

    };

const getNextPractice = () => {

    if (
        !weeklyGoal?.days ||
        !weeklyGoal?.practiceTime
    ) {
        return null;
    }

    const scheduledDays =
        weeklyGoal.days.split(",");

    const dayMap = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
    };

    const now = new Date();

    const [hours, minutes] =
        weeklyGoal.practiceTime.split(":");

    for (let i = 0; i < 7; i++) {

        const candidate = new Date(now);

        candidate.setDate(
            now.getDate() + i
        );

        candidate.setHours(
            Number(hours),
            Number(minutes),
            0,
            0
        );

        const dayName =
            Object.keys(dayMap).find(
                day =>
                    dayMap[day] === candidate.getDay()
            );

        if (
            scheduledDays.includes(dayName) &&
            candidate > now
        ) {

            return {
                day: dayName,
                time: formatTime(
                    weeklyGoal.practiceTime
                )
            };

        }

    }

    return null;

};
useEffect(() => {

    if (!weeklyGoal) {
        return;
    }

    setWeeklyTarget(
        weeklyGoal.target || 5
    );

    setSelectedDays(
        weeklyGoal.days
            ? weeklyGoal.days.split(",")
            : []
    );

    setPracticeTime(
        weeklyGoal.practiceTime || "19:00"
    );

}, [weeklyGoal]);
    return (

        <>

            <div className="goal-card">

                <div className="goal-header">

                    <h2>Weekly Goal</h2>

                    <button
                        className="goal-calendar-btn"
                        onClick={() => setShowModal(true)}
                        title="Schedule practice"
                    >

                        <HiOutlineCalendarDays />

                    </button>

                </div>


                <div
                    className="goal-circle"
                    style={{
                        "--progress": `${percentage}%`
                    }}
                >

                    <div className="goal-inner">

                        <h1>{percentage}%</h1>

                        <p>Completed</p>

                    </div>

                </div>


                <div className="goal-progress">

                    <div
                        className="goal-fill"
                        style={{
                            width: `${percentage}%`
                        }}
                    ></div>

                </div>


                <div className="goal-footer">

                    <div className="goal-task">

                        <HiOutlineCheckCircle />

                        <span>

                            {completedInterviews} of{" "}

                            {weeklyGoal?.target || weeklyTarget}

                            {" "}interviews completed

                        </span>

                    </div>


                    <small>

                        {remaining > 0

                            ? `${remaining} interview${remaining === 1 ? "" : "s"} remaining this week`

                            : "🎉 Weekly goal completed!"

                        }

                    </small>

{getNextPractice() && (

    <small className="next-practice">

        Next practice:{" "}

        {getNextPractice().day}

        {" "}at{" "}

        {getNextPractice().time}

    </small>

)}

                </div>

            </div>


            {showModal && (

                <div
                    className="goal-modal-overlay"
                    onClick={() => setShowModal(false)}
                >

                    <div
                        className="goal-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="goal-modal-header">

                            <div>

                                <h2>
                                    📅 Plan Your Week
                                </h2>

                                <p>
                                    Set your weekly interview practice schedule.
                                </p>

                            </div>


                            <button
                                className="goal-close-btn"
                                onClick={() => setShowModal(false)}
                            >

                                <HiOutlineXMark />

                            </button>

                        </div>


                        <div className="goal-section">

                            <h3>
                                🎯 Weekly Interview Goal
                            </h3>


                            <div className="goal-options">

                                {[3, 5, 7].map((number) => (

                                    <button
                                        key={number}
                                        className={
                                            weeklyTarget === number
                                                ? "goal-option selected"
                                                : "goal-option"
                                        }
                                        onClick={() =>
                                            setWeeklyTarget(number)
                                        }
                                    >

                                        <strong>
                                            {number}
                                        </strong>

                                        <span>
                                            interviews
                                        </span>

                                    </button>

                                ))}

                            </div>

                        </div>


                        <div className="goal-section">

                            <h3>
                                📆 Practice Days
                            </h3>


                            <div className="days-container">

                                {days.map((day) => (

                                    <button
                                        key={day}
                                        className={
                                            selectedDays.includes(day)
                                                ? "day-btn selected"
                                                : "day-btn"
                                        }
                                        onClick={() =>
                                            toggleDay(day)
                                        }
                                    >

                                        {day}

                                    </button>

                                ))}

                            </div>

                        </div>


                        <div className="goal-section">

                            <h3>
                                ⏰ Preferred Practice Time
                            </h3>


                            <input
                                type="time"
                                className="practice-time"
                                value={practiceTime}
                                onChange={(e) =>
                                    setPracticeTime(e.target.value)
                                }
                            />

                        </div>


                        <div className="goal-modal-footer">

                            <button
                                className="cancel-goal-btn"
                                onClick={() =>
                                    setShowModal(false)
                                }
                            >

                                Cancel

                            </button>


                            <button
                                className="save-goal-btn"
                                onClick={saveSchedule}
                            >

                                Save Schedule

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>

    );

}

export default WeeklyGoal;