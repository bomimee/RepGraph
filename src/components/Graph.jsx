import React, { createElement, useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Tooltip,
    XAxis,
    YAxis,
    ResponsiveContainer,
    AreaChart,
    Area,
    Scatter,
    ScatterChart
} from "recharts";

import useGetQueryData from "../hooks/useGetQueryData";
import useGetData from "../hooks/useGetData";

const COLORS = ["#FF6543" , "#4393FF", "#1CCAB8", "#FFAE4C", "#988AFC","#6FD195", "#07DBFA","#FFD56D"];

export function Graph({ datasource, userquestion }) {
    const { graphType, groupby, xAxis, yAxis } = useGetQueryData({ userquestion });
    const { data, group } = useGetData({ datasource, groupby, xAxis, yAxis });
    return (
        <>
            {graphType === "line" && (
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={data} margin={{ top: 20, right: 50, left: 50, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="xlabel" type="category" tickFormatter={(value) => xAxis === "ZMONTH" ? `M${value}` : value} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        {group.map((item, index) => (
                            <Line
                                key={item}
                                type="monotone"
                                dataKey={item}
                                stroke={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            )}

            {graphType === "bar" && (
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={data} margin={{ top: 20, right: 50, left: 50, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            dataKey="xlabel"
                            type="category"
                            tickFormatter={(value) => {
                                const match = xAxis.match(/\d+/); // 숫자 추출
                                return xAxis.startsWith("Z") && match ? `M${match[0]}` : value;
                            }}
                        />
                        <YAxis
                            tickFormatter={(value) => value.toLocaleString()} // 1000000 → "1,000,000"
                            allowDecimals={false}  // 소수점 제거
                            interval={0}  // 모든 숫자 라벨 표시
                        />
                        <Tooltip />
                        <Legend />
                        {group.map((item, index) => (
                            <Bar key={item} dataKey={item} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            )}

            {graphType === "area" && (
                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={data} margin={{ top: 20, right: 50, left: 50, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="xlabel" type="category" tickFormatter={(value) => xAxis === "ZMONTH" ? `M${value}` : value} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        {group.map((item, index) => (
                            <Area
                                key={item}
                                type="monotone"
                                dataKey={item}
                                stroke={COLORS[index % COLORS.length]}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            )}

            {graphType === "scatter" && (
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart>
                        <CartesianGrid />
                        <XAxis type="category" dataKey="xlabel" />
                        <YAxis type="number" />
                        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                        {group.map((item, index) => (
                            <Scatter key={item} data={data} dataKey={item} fill={COLORS[index % COLORS.length]}>
                                {data.map((entry, idx) => (
                                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                                ))}
                            </Scatter>
                        ))}
                    </ScatterChart>
                </ResponsiveContainer>
            )}
        </>
    );
}
