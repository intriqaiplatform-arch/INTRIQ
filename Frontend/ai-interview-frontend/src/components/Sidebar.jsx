import {
    HiOutlineHome,
    HiOutlineMicrophone,
    HiOutlineBookOpen,
    HiOutlineDocumentText,
    HiOutlineChartBar,
    HiOutlineClock,
    HiOutlineBookmark,
    HiOutlineTrophy,
    HiOutlineCog6Tooth,
    HiOutlineArrowLeftOnRectangle,
    HiOutlineChevronRight,
} from "react-icons/hi2";

import "./../styles/sidebar.css";
import logo from "../assets/logo-dashboard.png";
import { NavLink } from "react-router-dom";

function Sidebar() {

    return (

        <aside className="sidebar">

            <div>

                <div className="logo">
<img
    src={logo}
    alt="INTRIQ Logo"
    className="logo-icon"
/>

                    <div>

                        <h2>INTRIQ</h2>

                        <p>AI Interview Platform</p>

                    </div>

                </div>

                <nav>

                    <ul>

                        <NavLink
    to="/dashboard"
    className={({ isActive }) =>
        isActive ? "sidebar-link active" : "sidebar-link"
    }
>

    <li>

        <HiOutlineHome />

        <span>Dashboard</span>

        <HiOutlineChevronRight className="arrow" />

    </li>

</NavLink>

    <NavLink
    to="/interviews"
    className={({ isActive }) =>
        isActive ? "sidebar-link active" : "sidebar-link"
    }
>

    <li>

        <HiOutlineMicrophone />

        <span>Interviews</span>

    </li>

</NavLink>

                       

                        <NavLink
    to="/resume-review"
    className={({ isActive }) =>
        isActive ? "sidebar-link active" : "sidebar-link"
    }
>

    <li>

        <HiOutlineDocumentText />

        <span>Resume Review</span>

    </li>

</NavLink>

                       <NavLink
    to="/analytics"
    className={({ isActive }) =>
        isActive ? "sidebar-link active" : "sidebar-link"
    }
>

    <li>

        <HiOutlineChartBar />

        <span>Analytics</span>

    </li>

</NavLink>

                        <NavLink

    to="/mock-history"

    className={({ isActive }) =>

        isActive

            ? "sidebar-link active"

            : "sidebar-link"

    }

>

    <li>

        <HiOutlineClock />

        <span>Mock History</span>

    </li>

</NavLink>

                       <NavLink
    to="/bookmarks"
    className={({ isActive }) =>
        isActive
            ? "sidebar-link active"
            : "sidebar-link"
}
>

    <li>

        <HiOutlineBookmark />

        <span>Bookmarks</span>

    </li>

</NavLink>


                        <NavLink
    to="/settings"
    className={({ isActive }) =>
        isActive
            ? "sidebar-link active"
            : "sidebar-link"
    }
>
    <li>

        <HiOutlineCog6Tooth />

        <span>Settings</span>

    </li>
</NavLink>

                    </ul>

                </nav>

            </div>

            <div>

              
                

            </div>

        </aside>

    );

}

export default Sidebar;