import "./../styles/scoreTrendChart.css";

import {

    LineChart,

    Line,

    XAxis,

    YAxis,

    Tooltip,

    CartesianGrid,

    ResponsiveContainer

} from "recharts";

function ScoreTrendChart({ data }) {

    return (

        <div className="chart-card">

            <h2>

                Interview Score Trend

            </h2>

            <ResponsiveContainer

                width="100%"

                height={350}

            >

                <LineChart

                    data={data}

                >

                    <CartesianGrid

                        strokeDasharray="3 3"

                    />

                    <XAxis

                        dataKey="date"

                    />

                    <YAxis

                        domain={[0,100]}

                    />

                    <Tooltip />

                    <Line

                        type="monotone"

                        dataKey="score"

                        stroke="#6D5DF6"

                        strokeWidth={4}

                        dot={{

                            r:6

                        }}

                    />

                </LineChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ScoreTrendChart;