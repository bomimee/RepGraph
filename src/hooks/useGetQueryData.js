import React, { useEffect, useState, createElement } from 'react'

export default function useGetQueryData({ userquestion }) {
    const [graphType, setGraphType] = useState("");
    const [groupby, setGroupby] = useState(""); //Model
    const [xAxis, setXAxis] = useState("");
    const [yAxis, setYAxis] = useState("");

    useEffect(() => {
        if (userquestion?.items?.length > 0) {
            // const item = userquestion.items[0]; 
            const length = userquestion.items.length; 
            const item = userquestion.items[length - 1]; 
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            const attributes = mxObject._jsonData.attributes;
            console.log("attributes", attributes)
            setGraphType(attributes?.Graph?.value || ""); //pie
            setGroupby(attributes?.Param1?.value || ""); //Model
            setXAxis(attributes?.Var1?.value || ""); //Month(12)
            setYAxis(attributes?.Var3?.value || ""); //ExpectedProfit
        }
    }, [userquestion]);
    return { graphType, groupby, xAxis, yAxis };
};