import "../styles/hero.css";
import heroImage from "../assets/hero-illustration.png";
import { useNavigate } from "react-router-dom";

function Hero() {

    const navigate = useNavigate();

    return (

        <section className="hero">

            <div className="hero-container">

                <div className="hero-content">

                    <span className="hero-badge">

                        Interview practice made simple

                    </span>

                    <h1>

                        Don't practice to answer.
                        <br />
                        Practice to stand out.

                    </h1>

                    <p>

                        Practice with realistic questions, understand where you can improve,
                        and walk into your next interview with confidence you've actually earned.

                    </p>

                    <div className="hero-buttons">

                        <button
                            className="hero-primary"
                            onClick={() => navigate("/signup")}
                        >
                            Start Practicing
                        </button>

                        <button
                            className="hero-secondary"
                            onClick={() => navigate("/how-it-works")}
                        >
                            See How It Works
                        </button>

                    </div>

                    <div className="hero-trust">

                        Built for students, graduates and professionals preparing for their next opportunity.

                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src={heroImage}
                        alt="Interview Illustration"
                    />

                </div>

            </div>

        </section>

    );
}

export default Hero;