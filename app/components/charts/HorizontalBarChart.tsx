"use client"

import React from 'react';

interface BarChartData {
    label: string;
    value: number;
    color: string;
}

interface HorizontalBarChartProps {
    data: BarChartData[];
    maxWidth?: number;
    height?: number;
    showPercentage?: boolean;
}

const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({ 
    data, 
    maxWidth = 200, 
    height = 8,
    showPercentage = true
}) => {
    // Calculate total for percentages
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    return (
        <div className="space-y-3">
            {data.map((item, index) => {
                const percentage = total > 0 ? (item.value / total) * 100 : 0;
                const barWidth = (percentage / 100) * maxWidth;
                
                return (
                    <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-[#6B7280] min-w-[60px]">
                            {item.label}
                        </span>
                        <div className="flex items-center gap-2 flex-1 max-w-[200px]">
                            <div className="relative flex-1">
                                {/* Background bar (light grey) */}
                                <div 
                                    className="bg-gray-300 rounded"
                                    style={{ 
                                        width: `${maxWidth}px`, 
                                        height: `${height}px` 
                                    }}
                                />
                                {/* Colored bar (blue) */}
                                <div 
                                    className="absolute top-0 left-0 rounded"
                                    style={{ 
                                        width: `${barWidth}px`, 
                                        height: `${height}px`,
                                        backgroundColor: item.color
                                    }}
                                />
                            </div>
                            {showPercentage && (
                                <span className="text-sm text-[#4B5563] font-medium min-w-[30px] text-right">
                                    {percentage.toFixed(0)}%
                                </span>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default HorizontalBarChart;
