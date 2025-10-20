"use client"

import React from 'react';

interface PieChartData {
    label: string;
    value: number;
    color: string;
}

interface PieChartProps {
    data: PieChartData[];
    size?: number;
    strokeWidth?: number;
}

const PieChart: React.FC<PieChartProps> = ({ 
    data, 
    size = 120, 
    strokeWidth = 20 
}) => {
    const radius = (size - strokeWidth) / 2;
    const center = size / 2;
    
    // Calculate total for percentages
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    // Generate SVG path for each segment
    let currentAngle = -90; // Start from top
    
    const segments = data.map((item, index) => {
        const percentage = total > 0 ? (item.value / total) * 100 : 0;
        const angle = (percentage / 100) * 360;
        
        const x1 = center + radius * Math.cos((currentAngle * Math.PI) / 180);
        const y1 = center + radius * Math.sin((currentAngle * Math.PI) / 180);
        
        const x2 = center + radius * Math.cos(((currentAngle + angle) * Math.PI) / 180);
        const y2 = center + radius * Math.sin(((currentAngle + angle) * Math.PI) / 180);
        
        const largeArcFlag = angle > 180 ? 1 : 0;
        
        // Handle the case where we have a full circle (100%)
        let pathData;
        if (angle >= 360) {
            // Full circle - draw a complete circle
            pathData = `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center} ${center + radius} A ${radius} ${radius} 0 1 1 ${center} ${center - radius}`;
        } else {
            // Partial circle - draw pie slice
            pathData = [
                `M ${center} ${center}`,
                `L ${x1} ${y1}`,
                `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                'Z'
            ].join(' ');
        }
        
        const segment = (
            <path
                key={index}
                d={pathData}
                fill={item.color}
                stroke="white"
                strokeWidth="2"
            />
        );
        
        currentAngle += angle;
        return segment;
    });

    return (
        <div className="flex items-center gap-4">
            <svg width={size} height={size} className="flex-shrink-0">
                {segments}
                {/* Center text for 100% single category */}
                {data.length === 1 && total > 0 && data[0].value === total && (
                    <text
                        x={center}
                        y={center}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="select-none"
                        fontSize="14"
                        fontWeight="bold"
                        fill="white"
                    >
                        100%
                        <tspan 
                            x={center} 
                            dy="20" 
                            fontSize="12" 
                            fontWeight="normal" 
                            fill="white"
                        >
                            {data[0].label}
                        </tspan>
                    </text>
                )}
            </svg>
            <div className="space-y-2">
                {data.map((item, index) => {
                    const percentage = total > 0 ? (item.value / total) * 100 : 0;
                    return (
                        <div key={index} className="flex items-center gap-2">
                            <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-sm text-[#4B5563]">
                                {item.label}: {percentage.toFixed(1)}%
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PieChart;
