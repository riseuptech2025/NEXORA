import React, { useState } from 'react';

export function GaugeChart({ value, max = 100, color = "#00A3FF", label = "", subLabel = "" }) {
  const numericValue = Number(value) || 0;
  const normalizedValue = Math.min(Math.max(numericValue, 0), max);
  const percentage = max > 0 ? (normalizedValue / max) * 100 : 0;
  const radius = 80;
  const strokeWidth = 14;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative w-48 h-24 overflow-hidden">
        <svg viewBox="0 0 180 100" className="w-full h-full">
          {/* Background Arc */}
          <path
            d="M 10 90 A 80 80 0 0 1 170 90"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Foreground Arc */}
          <path
            d="M 10 90 A 80 80 0 0 1 170 90"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
      </div>
      <div className="mt-2 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900">
          {max === 5 ? `${normalizedValue} / 5` : `${normalizedValue}%`}
        </h2>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gray-500">{label}</p>
        {subLabel && <p className="mt-0.5 text-[10px] text-gray-400">{subLabel}</p>}
      </div>
    </div>
  );
}

// --- Simple Bar Chart ---
export function BarChart({ data, color = "#00A3FF" }) {
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div className="flex items-end justify-between gap-2 h-40 mt-4">
      {data.map((item, i) => (
        <div key={i} className="flex flex-col items-center flex-1 group">
          <div className="w-full relative h-32 bg-gray-50 rounded-t-lg overflow-hidden flex items-end">
            <div
              className="w-full rounded-t-lg transition-all duration-1000 group-hover:opacity-80"
              style={{
                height: `${(item.value / maxValue) * 100}%`,
                backgroundColor: color,
                minHeight: item.value > 0 ? '4px' : '0'
              }}
            />
          </div>
          <span className="text-[10px] font-bold text-gray-500 mt-2 text-center">{item.label}</span>
          <span className="text-xs font-extrabold text-gray-900">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function TradingChart({ data }) {
  if (!data?.length) return null;

  const [hoveredPoint, setHoveredPoint] = useState(null);
  const maxCumulative = Math.max(...data.map((day) => day.cumulative), 1);
  const maxDaily = Math.max(...data.map((day) => day.daily), 1);
  const width = 800;
  const height = 240;
  const padding = 40;
  const lineBottom = height - padding - 45;
  const points = data.map((day, index) => {
    const x = data.length === 1
      ? width / 2
      : padding + (index / (data.length - 1)) * (width - padding * 2);
    const y = lineBottom - (day.cumulative / maxCumulative) * (lineBottom - padding);
    return { x, y, ...day };
  });
  const pathData = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x},${point.y}`;
    const previous = points[index - 1];
    const controlX = (previous.x + point.x) / 2;
    return `${path} C ${controlX},${previous.y} ${controlX},${point.y} ${point.x},${point.y}`;
  }, '');
  const areaData = `${pathData} L ${points[points.length - 1].x},${lineBottom} L ${points[0].x},${lineBottom} Z`;

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-[#0B1120] p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Cumulative user growth and daily registrations over the last 30 days"
        onMouseLeave={() => setHoveredPoint(null)}
      >
        <defs>
          <linearGradient id="tradeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            y1={height - padding - ratio * (height - padding * 2)}
            x2={width - padding}
            y2={height - padding - ratio * (height - padding * 2)}
            stroke="#1F2937"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        ))}
        <path d={areaData} fill="url(#tradeGrad)" />
        <path d={pathData} fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        {points.map((point, index) => (
          <g key={point.date || index} onMouseEnter={() => setHoveredPoint(point)}>
            <rect x={point.x - 10} y={padding} width={20} height={height - padding * 2} fill="transparent" className="cursor-crosshair" />
            {hoveredPoint?.date === point.date && (
              <>
                <line x1={point.x} y1={padding} x2={point.x} y2={height - padding} stroke="#4B5563" strokeDasharray="4 4" strokeWidth="1" />
                <circle cx={point.x} cy={point.y} r="5" fill="#10B981" stroke="#0B1120" strokeWidth="2" />
              </>
            )}
          </g>
        ))}
        {points.map((point, index) => {
          const barHeight = (point.daily / maxDaily) * 35;
          return (
            <rect
              key={point.date || index}
              x={point.x - 4}
              y={height - padding - Math.max(barHeight, 2)}
              width={8}
              height={Math.max(barHeight, 2)}
              rx="2"
              fill="#10B981"
              opacity={hoveredPoint?.date === point.date ? 1 : 0.4}
              className="cursor-crosshair transition-opacity duration-200"
              onMouseEnter={() => setHoveredPoint(point)}
            />
          );
        })}
      </svg>
      {hoveredPoint && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-[#374151] bg-[#1F2937] p-2 text-xs text-white shadow-xl"
          style={{
            left: `${Math.min(Math.max((hoveredPoint.x / width) * 100, 8), 92)}%`,
            top: `${Math.max((hoveredPoint.y / height) * 100 - 15, 5)}%`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <p className="mb-0.5 font-bold text-gray-300">{hoveredPoint.label}</p>
          <p className="text-sm font-extrabold text-[#10B981]">{hoveredPoint.cumulative.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400">+{hoveredPoint.daily} new</p>
        </div>
      )}
      <div className="mt-2 flex justify-between px-10 text-[10px] font-bold text-gray-500">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}