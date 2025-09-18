import React, { createElement } from "react";

import "./ui/Bomgraph.css";
import { Graph } from "./components/Graph";


export function Bomgraph(props) {
    const { DIE_REPORT_GRAPH } = props;

    console.log("datasource", DIE_REPORT_GRAPH);
    
    if (DIE_REPORT_GRAPH.status !== "available") {
        return <div>loading...</div>;
    }
    
    return <Graph datasource={DIE_REPORT_GRAPH}/>
}