import React, { useState, useEffect, createElement } from 'react'

export default function useGetData({ datasource, groupby, xAxis, yAxis }) {
    const [data, setData] = useState([]);
    const [group, setGroup] = useState([]); // 유니크한 그룹 리스트

    useEffect(() => {
        if (!datasource?.items) return;

        const groupedData = {};
        const itemSet = new Set();

        datasource.items.forEach(item => {
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            const attributes = mxObject._jsonData.attributes;

            const groupItem = attributes[groupby]?.value; // 아이템 ID (ex: "itemA", "itemB")
            const ylabel = attributes[yAxis]?.value;
            const numericYLabel = ylabel ? Number(ylabel.replace(/,/g, '')) : NaN;

            if (!groupItem || isNaN(numericYLabel)) return;

            itemSet.add(groupItem); // 유니크한 아이템 저장

            // xAxis에서 괄호 값(숫자) 분리
            const match = xAxis?.match(/^(.+?)\((\d+)\)$/);
            let xlabel = xAxis;

            if (match) {
                xlabel = match[1]; // 예: "Month"
                const extractedValue = match[2]; // 예: "12"
                const filterValue = attributes[xlabel]?.value;

                // extractedValue와 일치하는 데이터만 추가
                if (filterValue !== extractedValue) return;
            } else {
                xlabel = attributes[xAxis]?.value;
            }

            if (!xlabel) return;

            if (!groupedData[xlabel]) {
                groupedData[xlabel] = { xlabel };
            }

            groupedData[xlabel][groupItem] = numericYLabel;
        });

        setData(Object.values(groupedData)); // 데이터 변환 완료
        setGroup(Array.from(itemSet)); // 유니크한 그룹 리스트 설정
    }, [datasource, groupby, xAxis, yAxis]);

    return { data, group };
}