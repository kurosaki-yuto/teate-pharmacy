"use client";

import { motion } from "framer-motion";
import { getScoreColor, getScoreLabel } from "@/lib/scoring";

interface FatigueGaugeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const sizeConfig = {
  sm: { width: 100, stroke: 8, fontSize: "text-lg" },
  md: { width: 150, stroke: 10, fontSize: "text-2xl" },
  lg: { width: 200, stroke: 12, fontSize: "text-3xl" },
};

export default function FatigueGauge({
  score,
  size = "md",
  showLabel = true,
}: FatigueGaugeProps) {
  const config = sizeConfig[size];
  const radius = (config.width - config.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - score) / 100) * circumference; // 反転: 低スコアほど良い
  const color = getScoreColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        <svg
          width={config.width}
          height={config.width}
          viewBox={`0 0 ${config.width} ${config.width}`}
        >
          {/* 背景リング */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={config.stroke}
          />
          {/* スコアリング */}
          <motion.circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={config.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - progress }}
            transition={{ duration: 1, ease: "easeOut" }}
            transform={`rotate(-90 ${config.width / 2} ${config.width / 2})`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-bold ${config.fontSize}`} style={{ color }}>
            {score}
          </span>
          <span className="text-[10px] text-gray-400">/ 100</span>
        </div>
      </div>
      {showLabel && (
        <p className="text-sm font-medium" style={{ color }}>
          {getScoreLabel(score)}
        </p>
      )}
    </div>
  );
}
