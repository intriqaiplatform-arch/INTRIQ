import "./../styles/skillRadar.css";

import {

    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    ResponsiveContainer,
    Tooltip

} from "recharts";

function SkillRadar({ data }) {

    return (

        <div className="radar-card">

            <h2>AI Skill Radar</h2>

            <ResponsiveContainer
                width="100%"
                height={420}
            >

                <RadarChart
                    data={data}
                >

                    <PolarGrid />

                    <PolarAngleAxis
                        dataKey="skill"
                    />

                    <PolarRadiusAxis
                        domain={[0,100]}
                    />

                    <Radar

                        dataKey="score"

                        stroke="#6D5DF6"

                        fill="#6D5DF6"

                        fillOpacity={0.35}

                    />

                    <Tooltip />

                </RadarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default SkillRadar;