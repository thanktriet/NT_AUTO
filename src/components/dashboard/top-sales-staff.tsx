"use client";

import { Trophy, TrendingUp, Car } from "lucide-react";

interface SalesStaff {
  rank: number;
  name: string;
  avatar: string;
  sold: number;
  target: number;
  revenue: string;
  trend: string;
}

const staff: SalesStaff[] = [
  { rank: 1, name: "Trần Minh Tuấn", avatar: "TMT", sold: 12, target: 10, revenue: "4.2 tỷ", trend: "+3" },
  { rank: 2, name: "Lê Văn Hải", avatar: "LVH", sold: 9, target: 10, revenue: "3.1 tỷ", trend: "+2" },
  { rank: 3, name: "Phạm Thị Lan", avatar: "PTL", sold: 8, target: 8, revenue: "2.8 tỷ", trend: "+1" },
  { rank: 4, name: "Nguyễn Thị Hoa", avatar: "NTH", sold: 6, target: 8, revenue: "2.1 tỷ", trend: "0" },
  { rank: 5, name: "Võ Minh Khoa", avatar: "VMK", sold: 5, target: 7, revenue: "1.6 tỷ", trend: "+1" },
];

const rankColors = [
  "bg-yellow-100 text-yellow-700 border-yellow-300",
  "bg-gray-100 text-gray-700 border-gray-300",
  "bg-orange-100 text-orange-700 border-orange-300",
  "bg-gray-50 text-gray-500 border-gray-200",
  "bg-gray-50 text-gray-500 border-gray-200",
];

const avatarColors = ["bg-yellow-500", "bg-blue-500", "bg-purple-500", "bg-rose-500", "bg-cyan-500"];

export function TopSalesStaff() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-yellow-500" />
          <h3 className="text-sm font-semibold text-gray-800">Top TVBH tháng này</h3>
        </div>
      </div>

      <div className="space-y-3">
        {staff.map((person, index) => (
          <div key={person.name} className="flex items-center gap-3">
            {/* Rank */}
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${rankColors[index]}`}>
              {person.rank}
            </div>

            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full ${avatarColors[index]} flex items-center justify-center text-white text-[10px] font-bold`}>
              {person.avatar}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 truncate">{person.name}</p>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 flex items-center gap-0.5">
                  <Car size={10} /> {person.sold}/{person.target} xe
                </span>
                <span className="text-[10px] text-blue-600 font-medium">{person.revenue}</span>
              </div>
            </div>

            {/* Trend */}
            <div className="flex items-center gap-0.5">
              {person.trend !== "0" && <TrendingUp size={10} className="text-green-500" />}
              <span className={`text-[10px] font-medium ${person.trend !== "0" ? "text-green-600" : "text-gray-400"}`}>
                {person.trend !== "0" ? `${person.trend} xe` : "—"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
