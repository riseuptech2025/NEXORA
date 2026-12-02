import React, { useState, useEffect, useRef, useMemo } from 'react';

/* ============================================================
   Helpers
   ============================================================ */
function useCountUp(target, duration = 1100) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const to = Number(target) || 0;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

/* ============================================================
   GaugeChart — premium semicircular gauge
   ============================================================ */
export function GaugeChart({ value, max = 100, color = '#00A3FF', label = '', subLabel = '' }) {
  const numericValue = Number(value) || 0;
  const normalizedValue = Math.min(Math.max(numericValue, 0), max);
  const percentage = max > 0 ? (normalizedValue / max) * 100 : 0;

  const radius = 80;
  const strokeWidth = 16;
  const circumference = Math.PI * radius;
  const center = 90;

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const offset = mounted ? circumference - (percentage / 100) * circumference : circumference;
  const displayValue = useCountUp(normalizedValue, 1200);

  const gArc = useMemo(() => uid('gArc'), []);
  const gGlow = useMemo(() => uid('gGlow'), []);

  // Position of the tip dot
  const angle = Math.PI - (percentage / 100) * Math.PI;
  const tipX = center + Math.cos(angle) * radius;
  const tipY = center - Math.sin(angle) * radius;

  const ticks = Array.from({ length: 21 }, (_, i) => i);

  return (
    <div className="flex flex-col items-center justify-center w-full rounded-3xl bg-white/80 backdrop-blur p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-black/5">
      <div className="relative w-64 h-36">
        <svg viewBox="0 0 180 100" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={gArc} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color} stopOpacity="0.5" />
              <stop offset="60%" stopColor={color} stopOpacity="1" />
              <stop offset="100%" stopColor={color} stopOpacity="0.85" />
            </linearGradient>
            <filter id={gGlow} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Tick marks */}
          {ticks.map((i) => {
            const t = i / (ticks.length - 1);
            const a = Math.PI - t * Math.PI;
            const major = i % 5 === 0;
            const active = t <= percentage / 100;
            const len = major ? 6 : 3;
            const r1 = radius + 8;
            const r2 = r1 + len;
            const x1 = center + Math.cos(a) * r1;
            const y1 = center - Math.sin(a) * r1;
            const x2 = center + Math.cos(a) * r2;
            const y2 = center - Math.sin(a) * r2;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={active ? color : '#CBD5E1'}
                strokeWidth={major ? 1.8 : 1}
                strokeLinecap="round"
                opacity={active ? 1 : 0.6}
                style={{ transition: 'stroke 500ms ease' }}
              />
            );
          })}

          {/* Background arc */}
          <path
            d="M 10 90 A 80 80 0 0 1 170 90"
            fill="none"
            stroke="#EEF2F7"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Foreground arc */}
          <path
            d="M 10 90 A 80 80 0 0 1 170 90"
            fill="none"
            stroke={`url(#${gArc})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            filter={`url(#${gGlow})`}
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
          />

          {/* Tip dot */}
          {mounted && (
            <g style={{ transition: 'opacity 400ms ease 900ms' }}>
              <circle cx={tipX} cy={tipY} r="7" fill={color} opacity="0.25" />
              <circle cx={tipX} cy={tipY} r="4" fill="#fff" stroke={color} strokeWidth="2.5" />
            </g>
          )}
        </svg>

        {/* Center number */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-5xl font-black tracking-tight text-gray-900 tabular-nums leading-none">
            {max === 5 ? Math.round(displayValue) : Math.round(displayValue)}
            <span className="text-2xl text-gray-400 font-bold ml-0.5">
              {max === 5 ? '/5' : '%'}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-5 text-center">
        {label && (
          <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-600">
            {label}
          </p>
        )}
        {subLabel && (
          <p className="mt-1.5 text-[11px] font-medium text-gray-400">{subLabel}</p>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   BarChart — premium with tooltips + peak badge
   ============================================================ */
export function BarChart({ data, color = '#00A3FF' }) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const maxIndex = data.findIndex((d) => d.value === maxValue);

  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const gBar = useMemo(() => uid('gBar'), []);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 h-48 mt-2 px-1">
        {data.map((item, i) => {
          const pct = (item.value / maxValue) * 100;
          const isHover = hover === i;
          const isPeak = i === maxIndex && item.value > 0;

          return (
            <div
              key={i}
              className="flex flex-col items-center flex-1 relative"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              {/* Peak crown */}
              {isPeak && (
                <span className="absolute -top-5 text-[10px] font-black text-amber-500">
                  ★
                </span>
              )}

              {/* Value bubble */}
              <div
                className={`mb-1.5 px-2 py-0.5 rounded-full text-[10px] font-black tabular-nums transition-all duration-300 ${
                  isHover
                    ? 'bg-gray-900 text-white scale-110 shadow-lg'
                    : 'bg-gray-100 text-gray-600 scale-100'
                }`}
              >
                {item.value}
              </div>

              {/* Bar track */}
              <div className="w-full relative h-32 bg-gradient-to-b from-gray-50 to-gray-100 rounded-2xl overflow-hidden flex items-end ring-1 ring-inset ring-black/5">
                <div
                  className="w-full rounded-2xl relative"
                  style={{
                    height: mounted ? `${pct}%` : '0%',
                    minHeight: item.value > 0 ? '6px' : '0',
                    background: `linear-gradient(180deg, ${color} 0%, ${color}dd 40%, ${color}88 100%)`,
                    transition:
                      'height 900ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 300ms ease, transform 300ms ease',
                    transitionDelay: `${i * 50}ms`,
                    boxShadow: isHover
                      ? `0 0 0 2px ${color}55, 0 12px 24px ${color}66, inset 0 -8px 12px rgba(255,255,255,0.2)`
                      : 'inset 0 -6px 10px rgba(0,0,0,0.06)',
                    transform: isHover ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                >
                  {/* Shimmer overlay */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-50"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 45%)',
                    }}
                  />
                </div>
              </div>

              {/* Label */}
              <span
                className={`text-[10px] font-bold mt-2.5 text-center truncate w-full transition-colors ${
                  isHover ? 'text-gray-900' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mt-2" />
    </div>
  );
}

/* ============================================================
   TradingChart — premium animated line/area/bars
   ============================================================ */
export function TradingChart({ data }) {
  if (!data?.length) return null;
  return <TradingChartInner data={data} />;
}

function TradingChartInner({ data }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const maxCumulative = Math.max(...data.map((d) => d.cumulative), 1);
  const maxDaily = Math.max(...data.map((d) => d.daily), 1);
  const width = 800;
  const height = 280;
  const padding = 44;
  const barHeightMax = 44;
  const lineBottom = height - padding - barHeightMax - 8;
  const lineTop = padding;

  const points = data.map((day, index) => {
    const x =
      data.length === 1
        ? width / 2
        : padding + (index / (data.length - 1)) * (width - padding * 2);
    const y = lineBottom - (day.cumulative / maxCumulative) * (lineBottom - lineTop);
    return { x, y, ...day };
  });

  const pathData = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x},${point.y}`;
    const previous = points[index - 1];
    const controlX = (previous.x + point.x) / 2;
    return `${path} C ${controlX},${previous.y} ${controlX},${point.y} ${point.x},${point.y}`;
  }, '');

  const areaData = `${pathData} L ${points[points.length - 1].x},${lineBottom} L ${points[0].x},${lineBottom} Z`;

  const gArea = useMemo(() => uid('gArea'), []);
  const gLine = useMemo(() => uid('gLine'), []);
  const gBar = useMemo(() => uid('gBarT'), []);

  const lastPoint = points[points.length - 1];
  const peak = points.reduce((p, c) => (c.cumulative > p.cumulative ? c : p), points[0]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A1020] via-[#0B1120] to-[#0F172A] p-5 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.35)] ring-1 ring-emerald-500/10">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#00A3FF]/15 blur-3xl" />

      {/* Header */}
      <div className="relative mb-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400/80">
            Growth overview
          </p>
          <h3 className="mt-1 text-lg font-black text-white">
            {lastPoint.cumulative.toLocaleString()}{' '}
            <span className="text-xs font-semibold text-gray-400">users</span>
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300 ring-1 ring-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            Cumulative
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-gray-400 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/50" />
            Daily
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="relative h-auto w-full overflow-visible"
        role="img"
        aria-label="Cumulative user growth and daily registrations over the last 30 days"
        onMouseLeave={() => setHoveredPoint(null)}
      >
        <defs>
          <linearGradient id={gArea} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gLine} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#00A3FF" />
          </linearGradient>
          <linearGradient id={gBar} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34D399" stopOpacity="1" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
          </linearGradient>
          <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid + axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = lineTop + (1 - ratio) * (lineBottom - lineTop);
          return (
            <g key={ratio}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#1F2937"
                strokeDasharray="3 5"
                strokeWidth="1"
                opacity="0.7"
              />
              <text
                x={padding - 10}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                fill="#6B7280"
                fontWeight="700"
              >
                {Math.round(ratio * maxCumulative).toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* Area */}
        <path
          d={areaData}
          fill={`url(#${gArea})`}
          style={{ opacity: mounted ? 1 : 0, transition: 'opacity 1.2s ease 0.4s' }}
        />

        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke={`url(#${gLine})`}
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#glowLine)"
          style={{
            strokeDasharray: 3500,
            strokeDashoffset: mounted ? 0 : 3500,
            transition: 'stroke-dashoffset 1800ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />

        {/* Daily bars */}
        {points.map((point, index) => {
          const barH = (point.daily / maxDaily) * barHeightMax;
          const isHover = hoveredPoint?.date === point.date;
          return (
            <rect
              key={`bar-${point.date || index}`}
              x={point.x - 4.5}
              y={height - padding - Math.max(barH, 2)}
              width={9}
              height={Math.max(barH, 2)}
              rx="2.5"
              fill={`url(#${gBar})`}
              opacity={isHover ? 1 : 0.55}
              onMouseEnter={() => setHoveredPoint(point)}
              style={{ transition: 'opacity 200ms ease' }}
            />
          );
        })}

        {/* Peak marker */}
        <g>
          <circle cx={peak.x} cy={peak.y} r="8" fill="#F59E0B" opacity="0.15" />
          <circle cx={peak.x} cy={peak.y} r="4" fill="#F59E0B" />
          <text
            x={peak.x}
            y={peak.y - 12}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#F59E0B"
          >
            PEAK
          </text>
        </g>

        {/* Moving end dot */}
        {mounted && (
          <g>
            <circle cx={lastPoint.x} cy={lastPoint.y} r="12" fill="#10B981" opacity="0.2">
              <animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.05;0.3" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx={lastPoint.x} cy={lastPoint.y} r="5" fill="#fff" stroke="#10B981" strokeWidth="3" />
          </g>
        )}

        {/* Hover interaction */}
        {points.map((point, index) => (
          <g key={`pt-${point.date || index}`} onMouseEnter={() => setHoveredPoint(point)}>
            <rect
              x={point.x - 10}
              y={lineTop}
              width={20}
              height={lineBottom - lineTop + barHeightMax + 8}
              fill="transparent"
              className="cursor-crosshair"
            />
            {hoveredPoint?.date === point.date && (
              <>
                <line
                  x1={point.x}
                  y1={lineTop}
                  x2={point.x}
                  y2={height - padding}
                  stroke="#10B981"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                <circle cx={point.x} cy={point.y} r="10" fill="#10B981" opacity="0.2" />
                <circle cx={point.x} cy={point.y} r="5" fill="#10B981" stroke="#0B1120" strokeWidth="2.5" />
              </>
            )}
          </g>
        ))}
      </svg>

      {/* HUD tooltip */}
      {hoveredPoint && (
        <div
          className="pointer-events-none absolute z-10 min-w-[140px] rounded-2xl border border-emerald-500/30 bg-[#0B1120]/95 p-3 text-xs shadow-2xl backdrop-blur-xl"
          style={{
            left: `${Math.min(Math.max((hoveredPoint.x / width) * 100, 12), 88)}%`,
            top: `${Math.max((hoveredPoint.y / height) * 100 - 20, 6)}%`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-emerald-500/30 bg-[#0B1120]/95" />
          <p className="mb-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">
            {hoveredPoint.label}
          </p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black leading-none text-emerald-400">
              {hoveredPoint.cumulative.toLocaleString()}
            </span>
            <span className="text-[9px] font-bold text-gray-500">total</span>
          </div>
          <p className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-300">
            <span className="inline-block h-1 w-1 rounded-full bg-emerald-400" />
            +{hoveredPoint.daily} new today
          </p>
        </div>
      )}

      {/* X-axis */}
      <div className="mt-1 flex justify-between px-10 text-[10px] font-bold text-gray-500">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}