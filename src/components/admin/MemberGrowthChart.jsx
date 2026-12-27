import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const current = points[i];5
    const next = points[i + 1];
    const midX = (current.x + next.x) / 2;
    d += ` C ${midX} ${current.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }
  return d;
}

function niceMax(value) {
  if (value <= 0) return 100;
  const padded = value * 1.08;
  const magnitude = 10 ** Math.floor(Math.log10(padded));
  return Math.ceil(padded / magnitude) * magnitude;
}

export default function MemberGrowthChart({ data }) {
  const prefersReducedMotion = useReducedMotion();
  const [hoverIndex, setHoverIndex] = useState(null);

  const width = 640;
  const height = 268;
  const pad = { top: 22, right: 18, bottom: 38, left: 52 };
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;

  const chart = useMemo(() => {
    const values = data.map((item) => item.value);
    const maxValue = niceMax(Math.max(...values, 1));
    const minValue = 0;
    const range = maxValue - minValue || 1;

    const points = data.map((item, index) => {
      const x =
        data.length === 1
          ? pad.left + innerWidth / 2
          : pad.left + (index / (data.length - 1)) * innerWidth;
      const y = pad.top + (1 - (item.value - minValue) / range) * innerHeight;
      return { ...item, x, y };
    });

    const linePath = buildSmoothPath(points);
    const areaPath = points.length
      ? `${linePath} L ${points[points.length - 1].x} ${pad.top + innerHeight} L ${points[0].x} ${pad.top + innerHeight} Z`
      : '';

    const tickCount = 4;
    const ticks = Array.from({ length: tickCount + 1 }, (_, index) => {
      const value = Math.round((maxValue / tickCount) * (tickCount - index));
      const y = pad.top + (index / tickCount) * innerHeight;
      return { value, y };
    });

    return { points, linePath, areaPath, ticks, maxValue };
  }, [data, innerHeight, innerWidth, pad.left, pad.top]);

  const hovered = hoverIndex != null ? chart.points[hoverIndex] : null;
  const denseLabels = data.length > 8;

  return (
    <div
      className="relative w-full overflow-x-clip"
      onMouseLeave={() => setHoverIndex(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-56 w-full sm:h-64"
        role="img"
        aria-label="Member growth over the selected timeframe"
      >
        <defs>
          <linearGradient id="memberGrowthArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="memberGrowthLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>

        {chart.ticks.map((tick) => (
          <g key={tick.value}>
            <line
              x1={pad.left}
              y1={tick.y}
              x2={width - pad.right}
              y2={tick.y}
              className="stroke-slate-100 dark:stroke-slate-800"
              strokeWidth="1"
            />
            <text
              x={pad.left - 10}
              y={tick.y + 4}
              textAnchor="end"
              className="fill-slate-400 dark:fill-slate-500"
              fontSize="11"
            >
              {tick.value.toLocaleString('en-IN')}
            </text>
          </g>
        ))}

        <motion.path
          d={chart.areaPath}
          fill="url(#memberGrowthArea)"
          initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
        />
        <motion.path
          d={chart.linePath}
          fill="none"
          stroke="url(#memberGrowthLine)"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        {chart.points.map((point, index) => {
          const isHovered = hoverIndex === index;
          const showLabel = !denseLabels || index % 2 === 0 || index === chart.points.length - 1;

          return (
            <g key={point.label}>
              <rect
                x={point.x - innerWidth / Math.max(data.length, 1) / 2}
                y={pad.top}
                width={Math.max(innerWidth / Math.max(data.length, 1), 24)}
                height={innerHeight}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIndex(index)}
                onFocus={() => setHoverIndex(index)}
              />
              <motion.circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? 6 : 4}
                className="fill-white dark:fill-[#091724] stroke-blue-500"
                strokeWidth={isHovered ? 3 : 2.25}
                initial={{ scale: prefersReducedMotion ? 1 : 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.35 + index * 0.04, duration: 0.25 }}
              />
              {showLabel && (
                <text
                  x={point.x}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-500"
                  fontSize="11"
                  fontWeight="500"
                >
                  {point.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 min-w-[132px] -translate-x-1/2 -translate-y-[118%] rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-700 dark:bg-[#0B1E2E]"
          style={{
            left: `${(hovered.x / width) * 100}%`,
            top: `${(hovered.y / height) * 100}%`,
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-400">
            {hovered.label}
          </p>
          <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
            {hovered.value.toLocaleString('en-IN')} members
          </p>
        </div>
      )}
    </div>
  );
}
