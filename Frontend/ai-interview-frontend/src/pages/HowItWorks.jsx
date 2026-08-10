import "./../styles/howItWorks.css";

import Navbar from "../components/Navbar";

import {
    HiOutlineUserPlus,
    HiOutlineAdjustmentsHorizontal,
    HiOutlineSparkles,
    HiOutlineMicrophone,
    HiOutlineChartBar,
    HiOutlineArrowRight
} from "react-icons/hi2";

function HowItWorks() {

    const steps = [
        {
            number: "01",
            icon: HiOutlineUserPlus,
            title: "Create Your Account",
            description:
                "Sign up for INTRIQ and create your personal interview preparation profile."
        },

        {
            number: "02",
            icon: HiOutlineAdjustmentsHorizontal,
            title: "Choose Your Role",
            description:
                "Select the role you are preparing for, your experience level and the type of interview you want to practice."
        },

        {
            number: "03",
            icon: HiOutlineSparkles,
            title: "Get AI-Generated Questions",
            description:
                "INTRIQ generates interview questions tailored to your selected role and interview type."
        },

        {
            number: "04",
            icon: HiOutlineMicrophone,
            title: "Take the Interview",
            description:
                "Enter a realistic mock interview and answer questions under a structured time limit."
        },

        {
            number: "05",
            icon: HiOutlineChartBar,
            title: "Review Your Performance",
            description:
                "After completing the interview, review your score, answers and performance insights."
        }
    ];

    return (

        <div className="how-it-works-page">

            {/* NAVBAR */}

            <Navbar />


            {/* HERO */}

            <section className="how-hero">

                <div className="how-hero-badge">

                    <HiOutlineSparkles />

                    <span>
                        HOW INTRIQ WORKS
                    </span>

                </div>


                <h1>
                    From preparation
                    <br />

                    <span>
                        to interview-ready.
                    </span>
                </h1>


                <p>
                    INTRIQ turns interview preparation into a
                    structured process. Practice, receive feedback,
                    track your progress and improve with every interview.
                </p>

            </section>


            {/* PROCESS */}

            <section className="how-process">

                <div className="how-section-heading">

                    <span>
                        SIMPLE PROCESS
                    </span>

                    <h2>
                        Prepare in five simple steps.
                    </h2>

                    <p>
                        Everything you need to turn interview preparation
                        into consistent practice.
                    </p>

                </div>


                <div className="how-steps">

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (

                            <div
                                className="how-step"
                                key={step.number}
                            >

                                <div className="how-step-number">
                                    {step.number}
                                </div>


                                <div className="how-step-icon">

                                    <Icon />

                                </div>


                                <div className="how-step-content">

                                    <h3>
                                        {step.title}
                                    </h3>

                                    <p>
                                        {step.description}
                                    </p>

                                </div>


                                {index !== steps.length - 1 && (

                                    <div className="how-step-line"></div>

                                )}

                            </div>

                        );

                    })}

                </div>

            </section>


            {/* EXPERIENCE SECTION */}

            <section className="how-experience">

                <div className="how-experience-content">

                    <span>
                        BUILT FOR BETTER PREPARATION
                    </span>

                    <h2>
                        Practice like it's
                        <br />
                        the real thing.
                    </h2>

                    <p>
                        Choose your role, start an interview and
                        experience a structured preparation workflow
                        designed to help you become more confident
                        before the real interview.
                    </p>


                    <a
                        href="/signup"
                        className="how-start-button"
                    >
                        Start Preparing

                        <HiOutlineArrowRight />

                    </a>

                </div>


                <div className="how-experience-visual">

                    <div className="experience-card">

                        <div className="experience-card-top">

                            <span>
                                INTERVIEW SESSION
                            </span>

                            <div className="experience-status">
                                LIVE
                            </div>

                        </div>


                        <div className="experience-question">

                            <small>
                                QUESTION 04 / 10
                            </small>

                            <h3>
                                Tell me about a challenging
                                problem you solved.
                            </h3>

                        </div>


                        <div className="experience-progress">

                            <div></div>

                        </div>


                        <div className="experience-footer">

                            <span>
                                06:42 remaining
                            </span>

                            <span>
                                Technical Interview
                            </span>

                        </div>

                    </div>

                </div>

            </section>


            {/* CTA */}

            <section className="how-cta">

                <span>
                    READY WHEN YOU ARE
                </span>

                <h2>
                    Your next interview
                    <br />
                    starts here.
                </h2>

                <p>
                    Practice today. Walk into your next interview
                    with confidence.
                </p>


                <a
                    href="/signup"
                    className="how-cta-button"
                >
                    Get Started

                    <HiOutlineArrowRight />

                </a>

            </section>

        </div>

    );
}

export default HowItWorks;