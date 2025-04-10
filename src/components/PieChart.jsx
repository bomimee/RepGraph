import React, { createElement, useEffect } from 'react'
import {
    Cell,
    Pie,
    PieChart,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

import useGetQueryData from "../hooks/useGetQueryData";
import useGetPieData from "../hooks/useGetPieData";

const COLORS = ["#FF6543" , "#4393FF", "#1CCAB8", "#FFAE4C", "#988AFC","#6FD195", "#07DBFA","#FFD56D"];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
        <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

export default function PieChartComponent({ datasource, userquestion }) {
    const { groupby, xAxis, yAxis } = useGetQueryData({ userquestion });
    const { piedata, pie2data, numberOfPieSet } = useGetPieData({ datasource, groupby, xAxis, yAxis });

    if ((!Array.isArray(piedata) || piedata.length === 0) && (!Array.isArray(pie2data) || pie2data.length === 0)) {
        return <p>No data available</p>;
    }

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "20px",
                justifyContent: "center",
                alignItems: "center",
                maxWidth: "1000px",
                margin: "auto",
            }}
        >
            {pie2data.length > 0 ? (
                <div key="single-pie" style={{ textAlign: "center" }}>
                    <ResponsiveContainer width={400} height={400}>
                        <h3 style={{ color: "#333", margin: "0"}}>
                            {groupby.startsWith("Z")
                                ? `M${numberOfPieSet[0] ?? "N/A"}`
                                : numberOfPieSet[0] ?? "N/A"}
                        </h3>
                        <PieChart>
                            <Pie
                                data={pie2data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label={renderCustomizedLabel}
                            >
                                {pie2data.map((_, idx) => (
                                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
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
                            <PieChart>
                                <Pie
                                    data={Object.entries(entry).map(([name, value]) => ({ name, value }))}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    label={renderCustomizedLabel}
                                >
                                    {Object.entries(entry).map((_, idx) => (
                                        <Cell key={`cell-${idx}`} fill={COLORS[(index + idx) % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                ))
            )}
        </div>
    );
}