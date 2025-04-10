import React, { useState, useEffect, createElement } from 'react'

export default function useGetPieData2({ datasource, groupby, xAxis, yAxis }) {
    const [piedata, setPiedata] = useState([]);
    const [numberOfPieSet, setNumberOfPieSet] = useState([]);
    useEffect(() => {
        if (!datasource?.items) return;
        let arrayData = []; 
        const groupedData = {}; 
        const newNumberOfPieSet = [];

        datasource.items.forEach(item => {
            const symbol = Object.getOwnPropertySymbols(item)[0];
            const mxObject = item[symbol];
            const attributes = mxObject._jsonData.attributes;
            const numberOfPie = attributes[groupby]?.value;
            const aPie = xAxis ? attributes[xAxis]?.value : null;

            const ylabel = attributes[yAxis]?.value;
            const toNumber = ylabel ? Number(ylabel.replace(/,/g, '')) : NaN;

            if (!numberOfPie || !aPie) return; 

            if (!newNumberOfPieSet.includes(numberOfPie)) {
                newNumberOfPieSet.push(numberOfPie);
            }

            if (!groupedData[numberOfPie]) {
                groupedData[numberOfPie] = {};
            }

            groupedData[numberOfPie][aPie] = (groupedData[numberOfPie][aPie] || 0) + toNumber;
        });

        arrayData = newNumberOfPieSet.map(numberOfPie => {
            const entry = groupedData[numberOfPie];
            const result = {};
            Object.entries(entry).forEach(([aPie, value]) => {
                result[aPie] = value; 
            });
            return result; 
        });

        setPiedata(arrayData);
        setNumberOfPieSet(newNumberOfPieSet); 

    }, [datasource, groupby, xAxis, yAxis]);

    return { piedata, numberOfPieSet };
}
