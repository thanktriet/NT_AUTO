"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Search, Plus, Eye, Edit, Trash2, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { api } from "@/lib/api";

interface Customer {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string | null;
  cccd: string | null;
  address: string | null;
  source: string | null;
  status: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  "Hoạt động": "bg-green-100 text-green-700",
  "Tiềm năng": "bg-blue-100 text-blue-700",
  "Không hoạt động": "bg-gray-100 text-gray-600",
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter !== "all") params.set("status", statusFilter);
    params.set("page", String(page));
    params.set("limit", "10");

    setLoading(true);
    api.customers.list(params.toString()).then((res) => {
      setCustomers(res.data);
      setTotal(res.total);
    }).finally(() => setLoading(false));
  }, [search, statusFilter, page]);

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Quản lý khách hàng</h2>
            <p className="text-xs text-gray-500">Danh sách tất cả khách hàng ({total})</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={14} />
              Xuất Excel
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
              <Plus size={16} />
              Thêm khách hàng
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm theo tên, SĐT, mã KH..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Hoạt động">Hoạt động</option>
              <option value="Tiềm năng">Tiềm năng</option>
              <option value="Không hoạt động">Không hoạt động</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-sm text-gray-500">Đang tải...</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Mã KH</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Khách hàng</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">SĐT</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Nguồn</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Trạng thái</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-xs font-medium text-blue-600">{customer.code}</td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-gray-800">{customer.name}</p>
                      <p className="text-[10px] text-gray-500">{customer.address?.split(",")[0] || ""}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{customer.phone}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{customer.email || "—"}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{customer.source || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[customer.status] || "bg-gray-100 text-gray-600"}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <a href={`/customers/${customer.id}`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                          <Eye size={14} />
                        </a>
                        <button className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg">
                          <Edit size={14} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-8 text-center text-xs text-gray-500">Không tìm thấy khách hàng</td></tr>
                )}
              </tbody>
            </table>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">Trang {page}/{totalPages} — {total} khách hàng</p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                  <ChevronLeft size={14} className="text-gray-500" />
                </button>
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                  <ChevronRight size={14} className="text-gray-500" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
