"use client"

import React from 'react';

interface LineChartData {
    month: string;
    value: number;
}

interface LineChartProps {
    data: LineChartData[];
    color?: string;
    title: string;
    height?: number;
    maxValue?: number;
}

const LineChart: React.FC<LineChartProps> = ({ 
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
    
    // Generate SVG path for the line
    const points = data.map((item, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = padding + chartHeight - (item.value / calculatedMaxValue) * chartHeight;
        return `${x},${y}`;
    });
    
    const pathData = `M ${points.join(' L ')}`;
    
    // Generate circles for data points
    const circles = data.map((item, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = padding + chartHeight - (item.value / calculatedMaxValue) * chartHeight;
        return (
            <circle
                key={index}
                cx={x}
                cy={y}
                r={4}
                fill={color}
                stroke="white"
                strokeWidth={2}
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
        const x = padding + (index / (data.length - 1)) * chartWidth;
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
                
                {/* Line */}
                <path
                    d={pathData}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                />
                
                {/* Data points */}
                {circles}
            </svg>
        </div>
    );
};

export default LineChart;
