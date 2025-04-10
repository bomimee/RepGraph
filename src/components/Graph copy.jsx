import React, { createElement, useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    Tooltip,
    XAxis,
    YAxis,
    ResponsiveContainer,
    AreaChart,
    Area,
    Scatter,
    ScatterChart
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

function Graph({ datasource, userquestion }) {
    console.log("userquestion", userquestion);
    console.log("datasource", datasource);
    const [data, setData] = useState([]);
    const [graphType, setGraphType] = useState("");
    const [group, setGroup] = useState([]);
    const [xAxis, setXAxis] = useState("");
    const [yAxis, setYAxis] = useState("");
    const [x2Axis, setX2Axis] = useState("");
    const [y2Axis, setY2Axis] = useState("");
    useEffect(() => {
        if (userquestion?.items) {
            userquestion.items.forEach((item) => {
                const symbol = Object.getOwnPropertySymbols(item)[0];
                const mxObject = item[symbol];
                const attributes = mxObject._jsonData.attributes;
                const graph = attributes?.Graph;
                const var1 = attributes?.Var1?.value; // 그룹룹
                const var2 = attributes?.Var2?.value; // X축축
                const var3 = attributes?.Var3?.value; // y축축
                const var4 = attributes?.Var4?.value;
                setGraphType(graph.value);
                setGroup(var1);
                setXAxis(var2); //분기
                //setYAxis(var3);
                // setX2Axis("")
                // setY2Axis(var4);
            });
        }
    }, [userquestion]);

    useEffect(() => {
        if (datasource?.items) {
            const dataArray = [];
            datasource.items.forEach((item) => {
                const symbol = Object.getOwnPropertySymbols(item)[0];
                const mxObject = item[symbol];
                const attributes = mxObject._jsonData.attributes;

                if (attributes[xAxis]?.value !== undefined && attributes[yAxis]?.value !== undefined) {
                    const groupValue = attributes[group];
                    const xValue = attributes[xAxis];
                    const yValue = attributes[yAxis];
                    const x2Value = attributes[x2Axis] || null;
                    const y2Value = attributes[y2Axis] || null;

                    dataArray.push({
                        x: xValue,
                        y: yValue,
                        x2: x2Value,
                        y2: y2Value
                    });
                }
            });

            const transformedData = dataArray.map((item) => ({
                x: item.x.value,
                y: parseFloat(item.y.value),
                x2: item.x2?.value || null,
                y2: item.y2 ? parseFloat(item.y2.value) : null
            }));
            setData(transformedData);
        }
    }, [datasource, xAxis, yAxis, x2Axis, y2Axis]);


    return (
        <>
            {graphType === "pie" && (
                <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                        <Pie
                            data={data.map(item => ({ x: item.x, y: item.y }))}
                            dataKey="y"
                            nameKey="x"
                            cx="25%"
                            cy="50%"
                            outerRadius={60}
                            fill="#82ca9d"
                            label
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        {y2Axis && (
                            <Pie
                                data={data.map(item => ({ x: item.x, y: item.y2 || 0 }))}
                                dataKey="y"
                                nameKey="x"
                                cx="75%"
                                cy="50%"
                                outerRadius={60}
                                fill="#FF8042"
                                label
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        )}
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
            {graphType === "bar" && (
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="y" fill="#82ca9d" />
                        {y2Axis && <Bar dataKey="y2" fill="#FF8042" />}
                    </BarChart>
                </ResponsiveContainer>
            )}
            {graphType === "line" && (
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="y" stroke="#82ca9d" />
                        {y2Axis && <Line type="monotone" dataKey="y2" stroke="#FF8042" />}
                    </LineChart>
                </ResponsiveContainer>
            )}
            {graphType === "area" && (
                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area type="monotone" dataKey="y" stroke="#82ca9d" fill="#82ca9d" />
                        {y2Axis && <Area type="monotone" dataKey="y2" stroke="#FF8042" fill="#FF8042" />}
                    </AreaChart>
                </ResponsiveContainer>
            )}
            {graphType === "scatter" && (
                <ResponsiveContainer width="100%" height={400}>
                    <ScatterChart>
                        <CartesianGrid />
                        <XAxis type="number" dataKey="y" />
                        <YAxis type="number" dataKey="y2" />
                        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                        <Scatter data={data} fill="#8884d8">
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            )}
        </>
    );
}