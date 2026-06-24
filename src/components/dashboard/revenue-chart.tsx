"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "T1", value: 45 },
  { month: "T2", value: 52 },
  { month: "T3", value: 48 },
  { month: "T4", value: 61 },
  { month: "T5", value: 55 },
  { month: "T6", value: 67 },
  { month: "T7", value: 72 },
  { month: "T8", value: 85 },
  { month: "T9", value: 78 },
  { month: "T10", value: 90 },
  { month: "T11", value: 95 },
  { month: "T12", value: 110 },
];

export function RevenueChart() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Doanh số bán hàng
        </h3>
        <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-600">
          <option>Năm 2024</option>
          <option>Năm 2023</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
