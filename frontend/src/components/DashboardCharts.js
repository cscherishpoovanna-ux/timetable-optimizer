// src/components/DashboardCharts.js
import React from "react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

export default function DashboardCharts({ chart }) {
  const deptData = [
    { name: "CSE", value: 12 },
    { name: "ECE", value: 9 },
    { name: "ME", value: 7 },
    { name: "CIV", value: 5 },
  ];

  const workloadData = [
    { day: "Mon", hours: 32 },
    { day: "Tue", hours: 28 },
    { day: "Wed", hours: 36 },
    { day: "Thu", hours: 41 },
    { day: "Fri", hours: 29 },
  ];

  return (
    <>
      {chart === "departments" && (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={deptData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              contentStyle={{
                background: "var(--card-bg)",
                borderRadius: "10px",
                border: "1px solid var(--border-soft)",
              }}
            />
            <Bar
              dataKey="value"
              radius={[10, 10, 0, 0]}
              fill="var(--chart-purple)"
            />
          </BarChart>
        </ResponsiveContainer>
      )}

      {chart === "workload" && (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={workloadData}>
            <defs>
              <linearGradient id="flowColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip
              contentStyle={{
                background: "var(--card-bg)",
                borderRadius: "10px",
                border: "1px solid var(--border-soft)",
              }}
            />
            <Area
              type="monotone"
              dataKey="hours"
              stroke="#60a5fa"
              fill="url(#flowColor)"
              strokeWidth={3}
              animationDuration={1100}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </>
  );
}
