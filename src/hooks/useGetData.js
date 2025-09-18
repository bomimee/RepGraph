import React, { useState, useEffect, createElement } from "react";

export default function useGetData({ datasource }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!datasource?.items) return;

        const graphData = [];
        datasource.items.forEach(item => {
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            const attributes = mxObject._jsonData.attributes;
            console.log("att", attributes);

            const ylabel = attributes.ROUND_RISKPOINT?.value;
            const xlabel = attributes.DIE_COUNT_BALL?.value;
            const isRep = attributes.IS_REP?.value;

            graphData.push({
                x: xlabel,
                y: ylabel,
                fill: isRep ? "#4393FF" : "#898989"
            });
        });
        console.log("data", data);

        setData(graphData); // 데이터 변환 완료
    }, [datasource]);

    return { data };
}
