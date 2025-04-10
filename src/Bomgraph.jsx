import React, { createElement } from "react";

import "./ui/Bomgraph.css";
import { Graph } from "./components/Graph";
import PieChartComponent from "./components/PieChart";
import useGetQueryData from "./hooks/useGetQueryData";
import DonutChartComponent from "./components/DonutChart";


export function Bomgraph(props) {
    const { datasource, userquestion } = props;

    console.log("datasource", datasource);
    console.log("userquestion", userquestion);
    
    if (datasource.status !== "available" || userquestion.status !== "available") {
        return <div>loading...</div>;
    }
    
    const { graphType } = useGetQueryData({ userquestion });
    console.log("graphType", graphType);

    // graphType이 아직 설정되지 않았으면 로딩 화면을 유지
    if (!graphType) return <div>loading...</div>;

    return graphType === "pie" ? (
        <PieChartComponent datasource={datasource} userquestion={userquestion} />

    ) : graphType === "donut" ? (<DonutChartComponent datasource={datasource} userquestion={userquestion} />) : (
        <Graph datasource={datasource} userquestion={userquestion} />
    );
}