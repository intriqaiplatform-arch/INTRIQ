import "./../styles/features.css";

import {
    HiOutlineSparkles,
    HiOutlineMicrophone,
    HiOutlineChatBubbleLeftRight,
    HiOutlineChartBar,
    HiOutlineDocumentText,
    HiOutlineClock,
    HiOutlineTrophy,
    HiOutlineShieldCheck
} from "react-icons/hi2";

import Navbar from "../components/Navbar";

function Features() {

    const features = [
        {
            icon: HiOutlineSparkles,
            title: "AI-Powered Interviews",
            description:
                "Practice realistic interviews with AI-generated questions tailored to your chosen role and experience level."
        },

        {
            icon: HiOutlineMicrophone,
            title: "Real Interview Practice",
            description:
                "Experience structured mock interviews designed to feel like an actual technical or professional interview."
        },

        {
            icon: HiOutlineChatBubbleLeftRight,
            title: "Answer Evaluation",
            description:
                "Get feedback on your answers and understand where you performed well and where you can improve."
        },

        {
            icon: HiOutlineChartBar,
            title: "Performance Analytics",
            description:
                "Track your interview scores, progress, accuracy and improvement over time."
        },

        {
            icon: HiOutlineDocumentText,
            title: "Resume Review",
            description:
                "Review your resume and identify areas that could be improved before applying for your next opportunity."
        },

        {
            icon: HiOutlineClock,
            title: "Timed Interviews",
            description:
                "Practice under realistic time constraints so you can become more confident under interview pressure."
        },

        {
            icon: HiOutlineTrophy,
            title: "Progress Tracking",
            description:
                "Keep track of your interview history and see how your preparation develops over time."
        },

        {
            icon: HiOutlineShieldCheck,
            title: "Secure & Private",
            description:
                "Your account and interview preparation data are protected with secure authentication."
        }
    ];

    return (

        <div className="features-page">

            {/* SAME NAVBAR AS HOME */}
            <Navbar />


            {/* HERO */}

            <section className="features-hero">

                <div className="features-hero-badge">

                    <HiOutlineSparkles />

                    <span>
                        Everything you need to prepare
                    </span>

                </div>


                <h1>
                    Prepare smarter.
                    <br />

                    <span>
                        Interview better.
                    </span>
                </h1>


                <p>
                    INTRIQ brings AI-powered interview practice,
                    personalized feedback and performance tracking
                    together in one platform.
                </p>

            </section>


            {/* FEATURES */}

            <section className="features-section">

                <div className="features-section-heading">

                    <span>
                        POWERFUL FEATURES
                    </span>

                    <h2>
                        Everything you need
                        <br />
                        to ace your next interview.
                    </h2>

                    <p>
                        From your first practice session to your
                        final preparation, INTRIQ helps you improve
                        every step of the way.
                    </p>

                </div>


                <div className="features-grid">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (

                            <div
                                className="feature-card"
                                key={index}
                            >

                                <div className="feature-icon">

                                    <Icon />

                                </div>


                                <h3>
                                    {feature.title}
                                </h3>


                                <p>
                                    {feature.description}
                                </p>


                                <div className="feature-number">
                                    0{index + 1}
                                </div>

                            </div>

                        );

                    })}

                </div>

            </section>


            {/* CTA */}

            <section className="features-cta">

                <div>

                    <span>
                        READY TO START?
                    </span>

                    <h2>
                        Your next interview
                        <br />
                        starts with preparation.
                    </h2>

                    <p>
                        Practice. Improve. Get confident.
                    </p>

                </div>


                <a
                    href="/signup"
                    className="features-cta-button"
                >
                    Start Preparing
                </a>

            </section>

        </div>

    );
}

export default Features;