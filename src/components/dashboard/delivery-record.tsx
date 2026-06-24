"use client";

import { ClipboardCheck, Camera } from "lucide-react";

export function DeliveryRecord() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ClipboardCheck size={16} className="text-emerald-600" />
          <h3 className="text-sm font-semibold text-gray-800">
            Biên bản giao xe — HD00100001098
          </h3>
        </div>
        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-100 text-emerald-700">
          Đã hoàn thành
        </span>
      </div>

      {/* Delivery details */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs">
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Ngày giao:</span>
          <span className="font-medium text-gray-800">15/03/2024</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Người giao:</span>
          <span className="font-medium text-gray-800">Trần Minh Tuấn</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Người nhận:</span>
          <span className="font-medium text-gray-800">Nguyễn Văn An</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Số khung:</span>
          <span className="font-medium text-gray-800">RLVFAE224PV</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Số máy:</span>
          <span className="font-medium text-gray-800">VF8P2024M001</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Km ODO:</span>
          <span className="font-medium text-gray-800">15 km</span>
        </div>
      </div>

      {/* Checklist */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs font-medium text-gray-700 mb-2">Hạng mục kiểm tra:</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Ngoại thất",
            "Nội thất",
            "Động cơ",
            "Phụ kiện",
            "Giấy tờ",
            "Bảo hành",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-emerald-500 bg-emerald-50 flex items-center justify-center">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="text-emerald-600"
                >
                  <path
                    d="M2 5L4 7L8 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-xs text-gray-600">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
