import "./../styles/rolePerformanceCard.css";

function RolePerformanceCard({ data }) {

    return (

        <div className="role-card">

            <h2>Performance by Role</h2>

            {

                data.map((role, index) => (

                    <div
                        key={index}
                        className="role-item"
                    >

                        <div className="role-header">

                            <span>{role.role}</span>

                            <span>{role.averageScore}%</span>

                        </div>

                        <div className="progress-bg">

                            <div

                                className="progress-fill"

                                style={{

                                    width: `${role.averageScore}%`

                                }}

                            />

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default RolePerformanceCard;