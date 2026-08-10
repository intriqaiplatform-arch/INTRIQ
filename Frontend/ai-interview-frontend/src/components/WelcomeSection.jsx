import "./../styles/welcome.css";
import { HiOutlineSparkles } from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";

function WelcomeSection() {

    const { user } = useAuth();

    const hour = new Date().getHours();

    let greeting = "Good evening";

    if (hour < 12) {

        greeting = "Good morning";

    } else if (hour < 18) {

        greeting = "Good afternoon";

    }

    return (
    <section className="welcome-section">

      <div className="welcome-text">

     <h1>
    {greeting}, <span>{user?.name}!</span> 👋
</h1>

        <p>
          Let's ace your next interview.
        </p>

      </div>

      <div className="quote-card">


    <div className="quote-content">

        <p>
            Preparation today
            <br />
            leads to success
            <br />
            tomorrow.
        </p>

    </div>

    <div className="target-icon">

        <img
            src="/images/target.png"
            alt="Target"
        />

    </div>

   

</div>

    </section>
  );
}

export default WelcomeSection;