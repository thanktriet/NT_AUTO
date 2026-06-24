"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Search, Plus, Eye, Edit, Phone, Mail } from "lucide-react";
import { api } from "@/lib/api";

const statusColors: Record<string, string> = {
  "Đang làm": "bg-green-100 text-green-700",
  "Nghỉ phép": "bg-yellow-100 text-yellow-700",
  "Đã nghỉ": "bg-gray-100 text-gray-600",
};

const avatarColors = ["bg-blue-600", "bg-emerald-600", "bg-purple-600", "bg-orange-600", "bg-rose-600", "bg-cyan-600", "bg-indigo-600"];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (deptFilter !== "all") params.set("department", deptFilter);

    setLoading(true);
    api.employees.list(params.toString()).then(setEmployees).finally(() => setLoading(false));
  }, [search, deptFilter]);

  const getInitials = (name: string) => name.split(" ").map(w => w[0]).join("").slice(-2).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Quản lý nhân viên</h2>
            <p className="text-xs text-gray-500">Tổng cộng {employees.length} nhân viên</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Plus size={16} />
            Thêm nhân viên
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-800">{employees.length}</p>
            <p className="text-xs text-gray-500 mt-1">Tổng</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{employees.filter(e => e.status === "Đang làm").length}</p>
            <p className="text-xs text-gray-500 mt-1">Đang làm</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-yellow-600">{employees.filter(e => e.status === "Nghỉ phép").length}</p>
            <p className="text-xs text-gray-500 mt-1">Nghỉ phép</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-400">{employees.filter(e => e.status === "Đã nghỉ").length}</p>
            <p className="text-xs text-gray-500 mt-1">Đã nghỉ</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm theo mã, tên nhân viên..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50">
              <option value="all">Tất cả phòng ban</option>
              <option value="Kinh doanh">Kinh doanh</option>
              <option value="Kế toán">Kế toán</option>
              <option value="Kỹ thuật">Kỹ thuật</option>
              <option value="Hành chính">Hành chính</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {employees.map((emp, index) => (
              <div key={emp.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-blue-200 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold`}>
                      {getInitials(emp.name)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{emp.name}</p>
                      <p className="text-[10px] text-gray-500">{emp.code}</p>
                    </div>
                  </div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[emp.status] || "bg-gray-100 text-gray-600"}`}>
                    {emp.status}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 w-14">Phòng ban:</span>
                    <span className="text-xs text-gray-700">{emp.department || "—"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 w-14">Chức vụ:</span>
                    <span className="text-xs text-gray-700">{emp.position || "—"}</span>
                  </div>
                  {emp.phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-600">{emp.phone}</span>
                    </div>
                  )}
                  {emp.email && (
                    <div className="flex items-center gap-2">
                      <Mail size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-600">{emp.email}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <a href={`/employees/${emp.id}`} className="flex-1 flex items-center justify-center gap-1 py-2 text-xs text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50">
                    <Eye size={12} /> Chi tiết
                  </a>
                  <a href={`/employees/${emp.id}?edit=1`} className="flex-1 flex items-center justify-center gap-1 py-2 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <Edit size={12} /> Sửa
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
