import React, { createElement, useState } from 'react'
import {
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Sector,
    Legend,
} from "recharts";

import useGetQueryData from "../hooks/useGetQueryData";
import useGetPieData from "../hooks/useGetPieData";

const COLORS = ["#FF6543" , "#4393FF", "#1CCAB8", "#FFAE4C", "#988AFC","#6FD195", "#07DBFA","#FFD56D"];

const renderActiveShape = (props, xAxis) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;

    const formattedName = xAxis.startsWith("Z")
        ? `M${payload.name}`
            : payload.name;

    return (
        <g>
            {/* ✅ 중앙 텍스트에 M 또는 Q 추가 */}
            <text
                x={cx}
                y={cy - 15} // ✅ 위로 이동하여 간격 확보
                textAnchor="middle"
                fill={fill}
                fontSize="16px"
                fontWeight="bold"
            >
                {formattedName}
            </text>

            <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius} startAngle={startAngle} endAngle={endAngle} fill={fill} />
            <Sector cx={cx} cy={cy} startAngle={startAngle} endAngle={endAngle} innerRadius={outerRadius + 6} outerRadius={outerRadius + 10} fill={fill} />

            <text
                x={cx}
                y={cy + 10}
                textAnchor="middle"
                fill="#333"
                fontSize="14px"
            >
                {value.toLocaleString()}
            </text>
            <text
                x={cx}
                y={cy + 30}
                textAnchor="middle"
                fill="#999"
                fontSize="12px"
            >
                {`(${(percent * 100).toFixed(2)}%)`}
            </text>
        </g>
    );
};

export default function DonutChartComponent({ datasource, userquestion }) {
    const { groupby, xAxis, yAxis } = useGetQueryData({ userquestion });
    const { piedata, pie2data, numberOfPieSet } = useGetPieData({ datasource, groupby, xAxis, yAxis });
    const [activeIndex, setActiveIndex] = useState(0);

    const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

    if ((!Array.isArray(piedata) || piedata.length === 0) && (!Array.isArray(pie2data) || pie2data.length === 0)) {
        return <p>No data available</p>;
    }
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "100px",
                justifyContent: "center",
                alignItems: "center",
                maxWidth: "800px",
                margin: "auto",
            }}
        >
            {pie2data.length > 0 ? (
                <div key="single-pie" style={{ textAlign: "center" }}>
                    <ResponsiveContainer width={400} height={400}>
                        <h3 style={{ color: "#333", margin: "0" }}>
                            {groupby.startsWith("Z")
                                ? `M${numberOfPieSet[0] ?? "N/A"}`
                                    : numberOfPieSet[0] ?? "N/A"}
                        </h3>
                        <PieChart margin={{ top: 20, right: 50, left: 50, bottom: 20 }}>
                            <Pie
                                activeIndex={activeIndex}
                                activeShape={(props) => renderActiveShape(props, xAxis)}
                                data={pie2data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                label={false}  
                                labelLine={false}
                                onMouseEnter={onPieEnter}
                            >
                                {pie2data.map((_, idx) => (
                                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                                ))}
                            </Pie>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                piedata.map((entry, index) => (
                    <div key={index} style={{ textAlign: "center" }}>
                        <ResponsiveContainer width={400} height={400}>
                            <h3 style={{ color: "#333", margin: "0" }}>
                                {groupby.startsWith("Z")
                                    ? `M${numberOfPieSet[0] ?? "N/A"}`
                                        : numberOfPieSet[index] ?? "N/A"}
                            </h3>
                            <PieChart margin={{ top: 20, right: 50, left: 50, bottom: 20 }}>
                                <Pie
                                    activeIndex={activeIndex}
                                    activeShape={(props) => renderActiveShape(props, xAxis)}
                                    data={Object.entries(entry).map(([name, value]) => ({ name, value }))}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={100}
                                    label={false}  
                                    labelLine={false}
                                    onMouseEnter={onPieEnter}
                                >
                                    {Object.entries(entry).map((_, idx) => (
                                        <Cell key={`cell-${idx}`} fill={COLORS[(index + idx) % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                ))
            )}
        </div>
    );
}