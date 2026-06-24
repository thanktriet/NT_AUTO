"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "01/03", revenue: 1200 },
  { date: "05/03", revenue: 1800 },
  { date: "10/03", revenue: 2400 },
  { date: "15/03", revenue: 3100 },
  { date: "20/03", revenue: 2800 },
  { date: "25/03", revenue: 3500 },
  { date: "30/03", revenue: 4200 },
];

export function RecentRevenueChart() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Lợi nhuận gần đây
        </h3>
        <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-600">
          <option>Tháng 3</option>
          <option>Tháng 2</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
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
            formatter={(value) => [`${value} triệu`, "Lợi nhuận"]}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.1}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
