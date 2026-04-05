"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { HealthCheck } from "@/lib/types";

interface ScoreChartProps {
  checks: HealthCheck[];
}

export default function ScoreChart({ checks }: ScoreChartProps) {
  if (checks.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl bg-gray-50">
        <p className="text-sm text-gray-400">
          チェック履歴がありません
        </p>
      </div>
    );
  }

  const data = checks.map((c, i) => ({
    name: new Date(c.createdAt).toLocaleDateString("ja-JP", {
      month: "short",
      day: "numeric",
    }),
    score: c.fatigueScore,
    index: i + 1,
  }));

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
            }}
            formatter={(value) => [`${value}点`, "疲労度"]}
          />
          <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="5 5" label="" />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#10b981" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
