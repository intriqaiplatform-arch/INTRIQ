import "./../styles/about.css";

import Navbar from "../components/Navbar";

import {
    HiOutlineSparkles,
    HiOutlineRocketLaunch,
    HiOutlineChartBar,
    HiOutlineUserGroup,
    HiOutlineLightBulb,
    HiOutlineArrowRight
} from "react-icons/hi2";

function About() {

    return (

        <div className="about-page">

            {/* NAVBAR */}

            <Navbar />


            {/* HERO */}

            <section className="about-hero">

                <div className="about-hero-badge">

                    <HiOutlineSparkles />

                    <span>
                        ABOUT INTRIQ
                    </span>

                </div>


                <h1>

                    Preparation should be
                    <br />

                    <span>
                        smarter, not harder.
                    </span>

                </h1>


                <p>

                    INTRIQ is an AI-powered interview preparation
                    platform designed to help candidates practice,
                    understand their performance and walk into their
                    next interview with confidence.

                </p>

            </section>


            {/* STORY */}

            <section className="about-story">

                <div className="about-story-label">

                    <span>
                        WHY INTRIQ
                    </span>

                </div>


                <div className="about-story-content">

                    <h2>
                        Interviews are stressful.
                        <br />
                        Preparation doesn't have to be.
                    </h2>


                    <p>

                        Preparing for an interview often means jumping
                        between random questions, videos, notes and
                        different platforms without knowing whether
                        you are actually improving.

                    </p>


                    <p>

                        INTRIQ brings that preparation into one place.
                        You can choose the role you are targeting,
                        practice realistic interviews, receive feedback
                        and track your progress over time.

                    </p>

                </div>

            </section>


            {/* MISSION */}

            <section className="about-mission">

                <div className="mission-content">

                    <span>
                        OUR MISSION
                    </span>


                    <h2>
                        Turn interview anxiety
                        <br />
                        into confidence.
                    </h2>


                    <p>

                        Our goal is simple: give candidates a place
                        where they can practice as many times as they
                        need before the real interview.

                    </p>


                    <p>

                        Every practice session should teach you
                        something. Every mistake should become an
                        opportunity to improve.

                    </p>

                </div>


                <div className="mission-visual">

                    <div className="mission-orbit orbit-one"></div>

                    <div className="mission-orbit orbit-two"></div>

                    <div className="mission-center">

                        <HiOutlineRocketLaunch />

                        <span>
                            GET READY
                        </span>

                    </div>

                </div>

            </section>


            {/* VALUES */}

            <section className="about-values">

                <div className="about-section-heading">

                    <span>
                        WHAT WE BELIEVE
                    </span>


                    <h2>
                        Built around better preparation.
                    </h2>


                    <p>
                        The principles behind the INTRIQ experience.
                    </p>

                </div>


                <div className="about-values-grid">


                    <div className="about-value-card">

                        <div className="about-value-icon">

                            <HiOutlineLightBulb />

                        </div>


                        <h3>
                            Practice with purpose
                        </h3>


                        <p>

                            Practice should be structured around
                            the role and skills you are actually
                            preparing for.

                        </p>

                    </div>


                    <div className="about-value-card">

                        <div className="about-value-icon">

                            <HiOutlineChartBar />

                        </div>


                        <h3>
                            Measure your progress
                        </h3>


                        <p>

                            Scores, interview history and performance
                            insights help you understand where you
                            are improving.

                        </p>

                    </div>


                    <div className="about-value-card">

                        <div className="about-value-icon">

                            <HiOutlineUserGroup />

                        </div>


                        <h3>
                            Built for candidates
                        </h3>


                        <p>

                            INTRIQ is designed around the needs of
                            people preparing for real opportunities.

                        </p>

                    </div>

                </div>

            </section>


            {/* PLATFORM */}

            <section className="about-platform">

                <div className="platform-text">

                    <span>
                        ONE PLATFORM
                    </span>


                    <h2>
                        Everything you need
                        <br />
                        in one place.
                    </h2>


                    <p>

                        From your first practice interview to your
                        final preparation session, INTRIQ gives you
                        the tools to prepare consistently.

                    </p>


                    <a
                        href="/signup"
                        className="about-start-button"
                    >

                        Start Preparing

                        <HiOutlineArrowRight />

                    </a>

                </div>


                <div className="platform-features">

                    <div className="platform-feature">

                        <strong>
                            AI
                        </strong>

                        <span>
                            Intelligent interview practice
                        </span>

                    </div>


                    <div className="platform-feature">

                        <strong>
                            01
                        </strong>

                        <span>
                            Structured preparation
                        </span>

                    </div>


                    <div className="platform-feature">

                        <strong>
                            ∞
                        </strong>

                        <span>
                            Practice and improve
                        </span>

                    </div>

                </div>

            </section>


            {/* CTA */}


        </div>

    );
}

export default About;