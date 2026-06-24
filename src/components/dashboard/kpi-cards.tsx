"use client";

import {
  Car,
  FileText,
  Truck,
  DollarSign,
  TrendingUp,
} from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  trend?: string;
}

function KpiCard({ title, value, icon, color, bgColor, trend }: KpiCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 mb-1">{title}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp size={12} />
              {trend}
            </p>
          )}
        </div>
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgColor}`}
        >
          <div className={color}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

export function KpiCards() {
  const cards: KpiCardProps[] = [
    {
      title: "Tổng xe trong kho",
      value: "125",
      icon: <Car size={22} />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "+12 tháng này",
    },
    {
      title: "Đơn hàng",
      value: "98",
      icon: <FileText size={22} />,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      trend: "+8 tuần này",
    },
    {
      title: "Xe đã giao",
      value: "16",
      icon: <Truck size={22} />,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      trend: "+3 tuần này",
    },
    {
      title: "Doanh thu",
      value: "12.500.000.000 đ",
      icon: <DollarSign size={22} />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      trend: "+15% so với tháng trước",
    },
    {
      title: "Lợi nhuận",
      value: "210.000.000 đ",
      icon: <TrendingUp size={22} />,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      trend: "+8% so với tháng trước",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <KpiCard key={card.title} {...card} />
      ))}
    </div>
  );
}
