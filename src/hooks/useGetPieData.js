import React, { useState, useEffect, createElement } from 'react'

export default function useGetPieData({ datasource, groupby, xAxis, yAxis }) {
    const [piedata, setPiedata] = useState([]);
    const [pie2data, setPie2data] = useState([]);
    const [numberOfPieSet, setNumberOfPieSet] = useState([]);

    let extractedValue = null;
    let aPie;
    let newNumberOfPieSet = [];
    useEffect(() => {
        if (!datasource?.items) return;
        const groupedData = {};
        datasource.items.forEach(item => {
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            const attributes = mxObject._jsonData.attributes;
            const numberOfPie = attributes[groupby]?.value; // 예: "Model"
            const match = xAxis?.match(/^(.+?)\((\d+)\)$/);
            aPie = xAxis ? attributes[xAxis]?.value : null;

            if (match) {
                aPie = match[1];        // 예: "Month"
                extractedValue = match[2]; // 예: "12"
            }

            const ylabel = attributes[yAxis]?.value;
            const toNumber = ylabel ? Number(ylabel.replace(/,/g, '')) : NaN;

            if (!numberOfPie || !aPie || isNaN(toNumber)) return;

            if (!extractedValue) {
                if (!newNumberOfPieSet.includes(numberOfPie)) {
                    newNumberOfPieSet.push(numberOfPie);
                }

                if (!groupedData[numberOfPie]) {
                    groupedData[numberOfPie] = {};
                }
                groupedData[numberOfPie][aPie] = (groupedData[numberOfPie][aPie] || 0) + toNumber;
            }

            else {
                const filterValue = attributes[aPie]?.value; // 예: "12"

                if (filterValue === extractedValue) {
                    if (!groupedData[numberOfPie]) {
                        groupedData[numberOfPie] = 0; // 숫자로 초기화
                    }
                    groupedData[numberOfPie] += toNumber; // 값 누적
                }
            }
        });

        let arrayData = [];
        let oneArrayData = []
        if (extractedValue) {

            oneArrayData = Object.entries(groupedData).map(([name, value]) => ({
                name,
                value
            }));
            newNumberOfPieSet = [extractedValue];
        } else {
            arrayData = newNumberOfPieSet.map(numberOfPie => {
                const entry = groupedData[numberOfPie];
                const result = {};
                Object.entries(entry).forEach(([aPie, value]) => {
                    result[aPie] = value;
                });
                return result;
            });
        }

        setPiedata(arrayData);
        setPie2data(oneArrayData)
        setNumberOfPieSet(newNumberOfPieSet);

    }, [datasource, groupby, xAxis, yAxis]);

    return { piedata, pie2data, numberOfPieSet };
}