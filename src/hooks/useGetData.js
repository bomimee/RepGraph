import React, { useState, useEffect, createElement } from "react";

export default function useGetData({ datasource }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!datasource || datasource.status !== "available") return;

        const graphData = [];

        datasource.items.forEach(item => {
            // Mendix Proxy object에서 실제 MxObject 꺼내기
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            if (!mxObject) return;

            // 1) 부모 속성
            const parentX = mxObject.get("DIE_COUNT_BALL");
            const parentY = mxObject.get("ROUND_RISKPOINT");
            const parentIsRep = mxObject.get("IS_REP");

            if (parentX != null && parentY != null) {
                graphData.push({
                    x: String(parentX), // 문자열로 변환
                    y: Number(parentY), // 숫자로 변환
                    fill: parentIsRep ? "#4393FF" : "#898989"
                });
            }

            // 2) association children (GUIDs)
            const childGuids = mxObject.getReferences("MyModule.Parent_Child");
            if (childGuids && childGuids.length > 0) {
                mx.data.get({
                    guids: childGuids,
                    callback: children => {
                        children.forEach(child => {
                            const childX = child.get("DIE_COUNT_BALL");
                            const childY = child.get("ROUND_RISKPOINT");
                            const childIsRep = child.get("IS_REP");

                            if (childX != null && childY != null) {
                                graphData.push({
                                    x: String(childX),
                                    y: Number(childY),
                                    fill: childIsRep ? "#4393FF" : "#898989"
                                });
                            }
                        });
                        console.log("📊 최종 graphData (부모+자식):", graphData);
                        setData([...graphData]);
                    }
                });
            } else {
                console.log("📊 graphData (부모만):", graphData);
                setData([...graphData]);
            }
        });
    }, [datasource]);
    return { data };
}
