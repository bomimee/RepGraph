import React, { createElement, useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis, ResponsiveContainer } from "recharts";

import useGetData from "../hooks/useGetData";

const COLORS = ["#4393FF", "#898989"];

export function Graph({ datasource }) {
    const { data } = useGetData({ datasource });
    // 데이터 최대값 구하기
    const maxValue = Math.max(...data.map(d => d.y));
    // 최대값보다 여유 있게 y축 상한선 설정 (20 단위 올림)
    const yMax = Math.ceil((maxValue + 20) / 20) * 20;

    return (
        <ResponsiveContainer width="100%" height={400}>
            <BarChart
                data={data}
                margin={{ top: 20, right: 50, left: 50, bottom: 20 }}
                barCategoryGap="40%"
                barSize={40}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" type="category" interval={0} />
                <YAxis domain={[0, yMax]} ticks={Array.from({ length: yMax / 20 + 1 }, (_, i) => i * 20)} />
                <Tooltip />
                <Legend />
                <Bar
                    dataKey="y"
                    name="x"
                    label={{ position: "top", formatter: val => `${val}%` }}
                    fill={({ fill }) => fill}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
