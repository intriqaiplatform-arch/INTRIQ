import "./../styles/statcard.css";

function StatCard({
    icon,
    iconBg,
    iconColor,
    title,
    value,
    change,
    changeColor
}) {

    return (

        <div className="stat-card">

           <div
    className="stat-icon"
    style={{
        background: iconBg,
        color: iconColor
    }}
>
    {icon}
</div>

            <div className="stat-info">

                <h4>{title}</h4>

                <h2>{value}</h2>

                <p style={{ color: changeColor }}>
                    {change}
                </p>

            </div>

        </div>

    );

}

export default StatCard;