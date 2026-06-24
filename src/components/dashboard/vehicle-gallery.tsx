"use client";

import { Car } from "lucide-react";

const vehicles = [
  {
    name: "Vinfast VF8 Plus",
    color: "Xanh dương",
    image: "/vehicles/vf8.png",
  },
  {
    name: "Toyota Vios G",
    color: "Trắng ngọc trai",
    image: "/vehicles/vios.png",
  },
  {
    name: "Hyundai Accent AT",
    color: "Đỏ",
    image: "/vehicles/accent.png",
  },
  {
    name: "Mazda CX-5 Premium",
    color: "Xám Machine",
    image: "/vehicles/cx5.png",
  },
];

export function VehicleGallery() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Car size={16} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-gray-800">
            Hình ảnh xe giao
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.name}
            className="relative bg-gray-50 rounded-lg p-3 border border-gray-100 hover:border-blue-200 transition-colors cursor-pointer group"
          >
            {/* Placeholder for vehicle image */}
            <div className="w-full h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-2 flex items-center justify-center">
              <Car size={32} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
            </div>
            <p className="text-xs font-medium text-gray-800">{vehicle.name}</p>
            <p className="text-[10px] text-gray-500">{vehicle.color}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
