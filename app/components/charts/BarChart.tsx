"use client"

import React from 'react';

interface BarChartData {
    month: string;
    value: number;
}

interface BarChartProps {
    data: BarChartData[];
    color?: string;
    title: string;
    height?: number;
    maxValue?: number;
}

const BarChart: React.FC<BarChartProps> = ({ 
    data, 
    color = '#2563EB',
    title,
    height = 200,
    maxValue
}) => {
    // Calculate dimensions
    const width = 300;
    const padding = 40;
    const chartWidth = width - (padding * 2);
    const chartHeight = height - (padding * 2);
    
    // Calculate max value if not provided
    const calculatedMaxValue = maxValue || Math.max(...data.map(d => d.value));
    
    // Generate bars
    const bars = data.map((item, index) => {
        const barWidth = chartWidth / data.length * 0.6; // 60% of available space
        const barHeight = (item.value / calculatedMaxValue) * chartHeight;
        const x = padding + (index / data.length) * chartWidth + (chartWidth / data.length - barWidth) / 2;
        const y = padding + chartHeight - barHeight;
        
        return (
            <rect
                key={index}
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx={2}
            />
        );
    });
    
    // Generate grid lines
    const gridLines = [];
    for (let i = 0; i <= 4; i++) {
        const y = padding + (i / 4) * chartHeight;
        gridLines.push(
            <line
                key={i}
                x1={padding}
                y1={y}
                x2={padding + chartWidth}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth={1}
            />
        );
    }
    
    // Generate Y-axis labels
    const yLabels = [];
    for (let i = 0; i <= 4; i++) {
        const value = Math.round((calculatedMaxValue / 4) * (4 - i));
        const y = padding + (i / 4) * chartHeight;
        yLabels.push(
            <text
                key={i}
                x={padding - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#6B7280"
            >
                {value}
            </text>
        );
    }
    
    // Generate X-axis labels
    const xLabels = data.map((item, index) => {
        const x = padding + (index / data.length) * chartWidth + (chartWidth / data.length) / 2;
        return (
            <text
                key={index}
                x={x}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fill="#6B7280"
            >
                {item.month}
            </text>
        );
    });
    
    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-sm font-medium text-[#6B7280] mb-4 text-start">{title}</h3>
            <svg width={width} height={height} className="mx-auto">
                {/* Grid lines */}
                {gridLines}
                
                {/* Y-axis labels */}
                {yLabels}
                
                {/* X-axis labels */}
                {xLabels}
                
                {/* Bars */}
                {bars}
            </svg>
        </div>
    );
};

export default BarChart;
