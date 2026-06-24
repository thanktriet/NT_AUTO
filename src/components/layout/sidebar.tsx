"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  ClipboardList,
  CreditCard,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Car,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: { id: string; label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Tổng quan",
    icon: <LayoutDashboard size={20} />,
    href: "/",
  },
  {
    id: "orders",
    label: "Quản lý đơn hàng",
    icon: <ClipboardList size={20} />,
    children: [
      { id: "orders-list", label: "Danh sách đơn hàng", href: "/orders" },
      { id: "orders-new", label: "Tạo đơn hàng mới", href: "/orders/new" },
    ],
  },
  {
    id: "customers",
    label: "Khách hàng",
    icon: <Users size={20} />,
    children: [
      { id: "customers-list", label: "Danh sách khách hàng", href: "/customers" },
      { id: "customers-new", label: "Thêm khách hàng", href: "/customers/new" },
    ],
  },
  {
    id: "inventory",
    label: "Kho xe",
    icon: <Car size={20} />,
    children: [
      { id: "inventory-list", label: "Danh sách xe", href: "/inventory" },
      { id: "inventory-import", label: "Nhập kho", href: "/inventory/import" },
    ],
  },
  {
    id: "payments",
    label: "Tiến độ thanh toán",
    icon: <CreditCard size={20} />,
    href: "/payments",
  },
  {
    id: "reports",
    label: "Báo cáo & Chỉ tiêu",
    icon: <BarChart3 size={20} />,
    children: [
      { id: "reports-kpi", label: "Dashboard chỉ tiêu", href: "/reports/kpi" },
      { id: "reports-revenue", label: "Báo cáo doanh thu", href: "/reports/revenue" },
    ],
  },
  {
    id: "employees",
    label: "Quản lý nhân viên",
    icon: <Users size={20} />,
    children: [
      { id: "employees-list", label: "Danh sách nhân viên", href: "/employees" },
      { id: "employees-info", label: "Thông tin nhân viên", href: "/employees/info" },
    ],
  },
  {
    id: "settings",
    label: "Cài đặt",
    icon: <Settings size={20} />,
    children: [
      { id: "settings-promotions", label: "Chính sách khuyến mãi", href: "/settings/promotions" },
      { id: "settings-templates", label: "Mẫu chứng từ (Word)", href: "/settings/templates" },
      { id: "settings-locations", label: "Vị trí xe", href: "/settings/locations" },
      { id: "settings-sources", label: "Nguồn xe", href: "/settings/sources" },
      { id: "settings-general", label: "Cài đặt chung", href: "/settings" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>(() => {
    // Auto-expand the parent menu based on current path
    const expanded: string[] = [];
    for (const item of menuItems) {
      if (item.children?.some(child => pathname.startsWith(child.href))) {
        expanded.push(item.id);
      }
    }
    return expanded.length > 0 ? expanded : ["orders"];
  });

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#1e2a3a] text-white flex flex-col z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-sm">
          V
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight">NTAuto</h1>
          <p className="text-[10px] text-gray-400">Auto Dealer</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        <ul className="space-y-0.5">
          {menuItems.map((item) => (
            <li key={item.id}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                      expandedItems.includes(item.id)
                        ? "bg-white/10 text-white"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.label}</span>
                    {expandedItems.includes(item.id) ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>
                  {expandedItems.includes(item.id) && (
                    <ul className="ml-8 mt-1 space-y-0.5">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <a
                            href={child.href}
                            className={cn(
                              "block px-3 py-2 rounded-lg text-xs transition-colors",
                              isActive(child.href)
                                ? "bg-blue-600 text-white"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                    isActive(item.href)
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* User info */}
      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
            NT
          </div>
          <div>
            <p className="text-xs font-medium">Nguyễn Triết</p>
            <p className="text-[10px] text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
