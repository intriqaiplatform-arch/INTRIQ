import "./../styles/difficultyChart.css";

import {

    PieChart,

    Pie,

    Cell,

    Tooltip,

    ResponsiveContainer,

    Legend

} from "recharts";

const COLORS = [

    "#6D5DF6",

    "#22C55E",

    "#F59E0B",

    "#EF4444"

];

function DifficultyChart({ data }) {

    return (

        <div className="difficulty-card">

            <h2>Difficulty Breakdown</h2>

            <ResponsiveContainer
                width="100%"
                height={320}
            >

                <PieChart>

                    <Pie

                        data={data}

                        dataKey="count"

                        nameKey="difficulty"

                        outerRadius={100}

                        innerRadius={60}

                    >

                        {

                            data.map((entry, index) => (

                                <Cell

                                    key={index}

                                    fill={
                                        COLORS[
                                            index % COLORS.length
                                        ]
                                    }

                                />

                            ))

                        }

                    </Pie>

                    <Tooltip />

                    <Legend />

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

}

export default DifficultyChart;