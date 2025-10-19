import React from 'react';
import { DendrogramNode } from '../../types';

interface LineChartProps {
  data: { year: number; value: number; forecast?: number; conf_low?: number; conf_high?: number; }[];
  yLabel?: string;
}

export const LineChart: React.FC<LineChartProps> = ({ data, yLabel = "Value" }) => {
  const width = 300;
  const height = 150;
  const margin = { top: 10, right: 10, bottom: 20, left: 30 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  if (!data || data.length === 0) return null;
  
  const yMax = Math.max(...data.map(d => Math.max(d.value, d.conf_high || d.value, d.forecast || d.value)));
  const yMin = 0;
  const xMin = Math.min(...data.map(d => d.year));
  const xMax = Math.max(...data.map(d => d.year));

  const toSvgX = (year: number) => margin.left + ((year - xMin) / (xMax - xMin)) * chartWidth;
  const toSvgY = (value: number) => margin.top + chartHeight - ((value - yMin) / (yMax - yMin)) * chartHeight;
  
  const actualData = data.filter(d => d.forecast === undefined && d.value > 0);
  const forecastData = data.filter(d => d.forecast !== undefined);
  const firstForecastPoint = actualData.length > 0 ? actualData[actualData.length -1] : null;

  const path = actualData.map(d => `${toSvgX(d.year)},${toSvgY(d.value)}`).join(' L ');
  const forecastPath = [firstForecastPoint, ...forecastData].filter(Boolean).map(d => `${toSvgX(d!.year)},${toSvgY(d!.forecast || d!.value)}`).join(' L ');

  const confidenceAreaPoints = [
      ...forecastData.map(d => ({ x: toSvgX(d.year), y: toSvgY(d.conf_high!) })),
      ...[...forecastData].reverse().map(d => ({ x: toSvgX(d.year), y: toSvgY(d.conf_low!) }))
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
       {/* Grid lines */}
      <line x1={margin.left} y1={margin.top} x2={margin.left + chartWidth} y2={margin.top} stroke="#e2e8f0" strokeWidth="0.5" />
      <line x1={margin.left} y1={margin.top + chartHeight / 2} x2={margin.left + chartWidth} y2={margin.top + chartHeight / 2} stroke="#e2e8f0" strokeWidth="0.5" />

      {/* Y Axis */}
      <text x={margin.left - 5} y={margin.top + 5} textAnchor="end" fontSize="8" fill="#718096">{yMax.toFixed(0)}</text>
      <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />
      <text x={margin.left - 5} y={margin.top + chartHeight} textAnchor="end" fontSize="8" fill="#718096">{yMin.toFixed(0)}</text>
      
      {/* X Axis */}
      <line x1={margin.left} y1={margin.top + chartHeight} x2={margin.left + chartWidth} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />
      <text x={margin.left} y={margin.top + chartHeight + 10} textAnchor="start" fontSize="8" fill="#718096">{xMin}</text>
      <text x={margin.left + chartWidth} y={margin.top + chartHeight + 10} textAnchor="end" fontSize="8" fill="#718096">{xMax}</text>

      {/* Confidence Area */}
      {forecastData.length > 0 && forecastData.every(d => d.conf_low !== undefined && d.conf_high !== undefined) && (
        <polygon points={confidenceAreaPoints.map(p => `${p.x},${p.y}`).join(' ')} fill="#2563EB" opacity="0.1" />
      )}
      
      {/* Actual Data Path */}
      {path && <path d={`M ${path}`} fill="none" stroke="#2563EB" strokeWidth="1.5" />}

      {/* Forecast Data Path */}
      {forecastPath && <path d={`M ${forecastPath}`} fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />}
    </svg>
  );
};


interface BarChartProps {
    data: { label: string; value: number }[];
    yLabel: string;
}
export const BarChart: React.FC<BarChartProps> = ({ data, yLabel }) => {
  const width = 400;
  const height = 180;
  const margin = { top: 10, right: 10, bottom: 40, left: 30 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  if (!data || data.length === 0) return null;

  const yMax = Math.max(...data.map(d => d.value));
  const barWidth = chartWidth / data.length * 0.8;
  const barSpacing = chartWidth / data.length;

  return (
    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {/* Y Axis */}
        <text x={margin.left - 5} y={margin.top + 5} textAnchor="end" fontSize="8" fill="#718096">{yMax.toFixed(0)}</text>
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />
        <text x={margin.left - 5} y={margin.top + chartHeight} textAnchor="end" fontSize="8" fill="#718096">0</text>
        
        {/* X Axis */}
        <line x1={margin.left} y1={margin.top + chartHeight} x2={margin.left + chartWidth} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />

        {data.map((d, i) => {
            const barHeight = (d.value / yMax) * chartHeight;
            const x = margin.left + i * barSpacing + (barSpacing - barWidth) / 2;
            const y = margin.top + chartHeight - barHeight;
            return (
                 <g key={i}>
                    <rect 
                        x={x} 
                        y={y} 
                        width={barWidth} 
                        height={barHeight} 
                        fill="#3B82F6" 
                        opacity="0.7"
                    />
                     <text x={x + barWidth / 2} y={y - 3} textAnchor="middle" fill="#4A5568" fontSize="8">{d.value}</text>
                    <text x={x + barWidth / 2} y={margin.top + chartHeight + 10} textAnchor="middle" fill="#718096" fontSize="8" transform={`rotate(-15, ${x + barWidth/2}, ${margin.top + chartHeight + 10})`}>{d.label}</text>
                 </g>
            )
        })}

    </svg>
    </div>
  )
}

interface HeatmapProps {
    data: {
        labels: string[];
        matrix: number[][];
    }
}
export const Heatmap: React.FC<HeatmapProps> = ({ data }) => {
    const { labels, matrix } = data;
    const size = 200;
    const cellSize = size / labels.length;
    
    const getColor = (value: number) => {
        const opacity = Math.max(0.1, 1 - value);
        return `rgba(37, 99, 235, ${opacity})`; // blue-600 with varying opacity
    }

    return (
        <svg viewBox={`0 0 ${size + 40} ${size + 40}`} className="w-full h-auto max-w-xs mx-auto">
            {labels.map((label, i) => (
                <text key={`label-y-${i}`} x={0} y={i * cellSize + cellSize / 2} dy="0.35em" fontSize="8" fill="#718096">{label}</text>
            ))}
            {labels.map((label, i) => (
                 <text key={`label-x-${i}`} x={20 + i * cellSize + cellSize / 2} y={size + 25} textAnchor="middle" fontSize="8" fill="#718096">{label}</text>
            ))}
            {matrix.map((row, i) => 
                row.map((cell, j) => (
                    <g key={`${i}-${j}`}>
                        <rect 
                            x={20 + j * cellSize} 
                            y={i * cellSize} 
                            width={cellSize} 
                            height={cellSize} 
                            fill={getColor(cell)}
                            stroke="#e2e8f0"
                            strokeWidth="1"
                        />
                        <text x={20 + j * cellSize + cellSize / 2} y={i * cellSize + cellSize/2} dy="0.35em" textAnchor="middle" fontSize="7" fill={cell > 0.5 ? '#f8fafc' : '#1e293b'}>{cell.toFixed(1)}</text>
                    </g>
                ))
            )}
        </svg>
    )
}

interface DendrogramProps {
    data: DendrogramNode;
}
export const Dendrogram: React.FC<DendrogramProps> = ({ data }) => {
    const width = 300;
    const height = 150;
    const margin = { top: 10, right: 90, bottom: 10, left: 10 };

    const getLeafCount = (node: DendrogramNode): number => {
        if (!node.children || node.children.length === 0) {
            return 1;
        }
        return node.children.reduce((acc, child) => acc + getLeafCount(child), 0);
    };

    const totalLeaves = getLeafCount(data);
    const leafSpacing = (height - margin.top - margin.bottom) / totalLeaves;

    // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
    const renderNode = (node: DendrogramNode, depth: number, yOffset: number): { elements: React.ReactElement[], y: number } => {
        const x = margin.left + depth * 30;

        if (!node.children || node.children.length === 0) {
            const y = yOffset + leafSpacing / 2;
            return {
                elements: [
                    <text key={node.name} x={x+5} y={y} dy="0.35em" fill="#4A5568" fontSize="10">{node.name}</text>
                ],
                y
            };
        }

        let currentYOffset = yOffset;
        // FIX: Replaced JSX.Element with React.ReactElement.
        const childrenElements: React.ReactElement[] = [];
        const childrenY: number[] = [];

        node.children.forEach(child => {
            const result = renderNode(child, depth + 1, currentYOffset);
            childrenElements.push(...result.elements);
            childrenY.push(result.y);
            currentYOffset += getLeafCount(child) * leafSpacing;
        });

        const y = (childrenY[0] + childrenY[childrenY.length - 1]) / 2;

        const clusterLine = (
            <g key={`cluster-${node.name}`}>
                <path d={`M ${x} ${childrenY[0]} L ${x} ${childrenY[childrenY.length - 1]}`} stroke="#cbd5e0" />
                {childrenY.map((cy, i) => (
                    <path key={i} d={`M ${x} ${cy} L ${x + 30} ${cy}`} stroke="#cbd5e0" />
                ))}
            </g>
        );

        const parentLine = depth > 0 ? (
            <path d={`M ${x-30} ${y} L ${x} ${y}`} stroke="#cbd5e0" />
        ) : null;
        
        return {
            // FIX: Replaced JSX.Element with React.ReactElement.
            elements: [...childrenElements, clusterLine, ...[parentLine].filter(Boolean) as React.ReactElement[]],
            y
        };
    };

    const { elements } = renderNode(data, 0, margin.top);

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
            {elements}
        </svg>
    )
}

interface ScatterPlotProps {
    data: { risk: number; return: number; label?: string }[];
    xLabel: string;
    yLabel: string;
}

export const ScatterPlot: React.FC<ScatterPlotProps> = ({ data, xLabel, yLabel }) => {
    const width = 300;
    const height = 180;
    const margin = { top: 10, right: 10, bottom: 20, left: 30 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    if (!data || data.length === 0) return null;

    const xMax = Math.max(...data.map(d => d.risk)) * 1.1;
    const yMax = Math.max(...data.map(d => d.return)) * 1.1;
    const xMin = 0;
    const yMin = 0;

    const toSvgX = (val: number) => margin.left + (val / xMax) * chartWidth;
    const toSvgY = (val: number) => margin.top + chartHeight - (val / yMax) * chartHeight;

    const path = data.map(d => `${toSvgX(d.risk)},${toSvgY(d.return)}`).join(' L ');

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200">
            {/* Y Axis */}
            <text x={margin.left - 5} y={margin.top + 5} textAnchor="end" fontSize="8" fill="#718096">{yMax.toFixed(2)}</text>
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />
            <text x={margin.left - 5} y={margin.top + chartHeight} textAnchor="end" fontSize="8" fill="#718096">{yMin.toFixed(2)}</text>
            <text x={margin.left - 15} y={margin.top + chartHeight/2} textAnchor="middle" fontSize="8" fill="#718096" transform={`rotate(-90, ${margin.left-15}, ${margin.top+chartHeight/2})`}>{yLabel}</text>
            
            {/* X Axis */}
            <line x1={margin.left} y1={margin.top + chartHeight} x2={margin.left + chartWidth} y2={margin.top + chartHeight} stroke="#cbd5e0" strokeWidth="1" />
            <text x={margin.left} y={margin.top + chartHeight + 10} textAnchor="start" fontSize="8" fill="#718096">{xMin}</text>
            <text x={margin.left + chartWidth} y={margin.top + chartHeight + 10} textAnchor="end" fontSize="8" fill="#718096">{xMax.toFixed(2)}</text>
            <text x={margin.left + chartWidth/2} y={margin.top + chartHeight + 20} textAnchor="middle" fontSize="8" fill="#718096">{xLabel}</text>

            {/* Path */}
            <path d={`M ${path}`} fill="none" stroke="#2563EB" strokeWidth="1.5" />

            {/* Points */}
            {data.map((d, i) => (
                <g key={i}>
                    <circle cx={toSvgX(d.risk)} cy={toSvgY(d.return)} r="3" fill={d.label ? "#D97706" : "#2563EB"} />
                    {d.label && (
                         <text x={toSvgX(d.risk)} y={toSvgY(d.return) - 7} textAnchor="middle" fontSize="8" fill="#D97706" className="font-semibold">{d.label}</text>
                    )}
                </g>
            ))}
        </svg>
    );
};
