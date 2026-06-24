"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Edit, Printer, Download, Paperclip, Upload, FileText, Image, Trash2, Tag, UserCheck, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const statusSteps = ["Mở", "Đã ghép", "Hóa đơn", "Chờ giải ngân", "Đã giao"];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [availableVehicles, setAvailableVehicles] = useState<any[]>([]);
  const [selectedVin, setSelectedVin] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [licensePlate, setLicensePlate] = useState("");
  const [updatingPlate, setUpdatingPlate] = useState(false);

  useEffect(() => {
    if (id) {
      api.orders.get(id).then((data) => {
        setOrder(data);
        setLicensePlate(data.licensePlate || "");
      }).finally(() => setLoading(false));
      // Load available vehicles
      api.vehicles.list("status=Có sẵn").then((data) => setAvailableVehicles(data));
    }
  }, [id]);

  const formatPrice = (val: string | null) => {
    if (!val || val === "0") return "0 đ";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50"><Sidebar /><Header />
        <main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50"><Sidebar /><Header />
        <main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Không tìm thấy đơn hàng</div></main>
      </div>
    );
  }

  const currentStatusIndex = statusSteps.indexOf(order.status);
  const totalPaid = order.payments?.reduce((sum: number, p: any) => sum + parseInt(p.amount), 0) || 0;
  const contractPrice = parseInt(order.contractPrice || "0");
  const progress = contractPrice > 0 ? Math.round((totalPaid / contractPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/orders")} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-800">Đơn hàng {order.code}</h2>
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${order.status === "Đã giao" ? "bg-green-100 text-green-700" : order.status === "Mở" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-gray-500">Tạo ngày {new Date(order.createdAt).toLocaleDateString("vi-VN")} • NV: {order.employee?.name || "—"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Printer size={14} /> In
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
              <Edit size={14} /> Chỉnh sửa
            </button>
          </div>
        </div>

        {/* Status pipeline */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === currentStatusIndex ? "bg-blue-600 text-white ring-4 ring-blue-100"
                    : index < currentStatusIndex ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                  }`}>
                    {index < currentStatusIndex ? "✓" : index + 1}
                  </div>
                  <span className={`text-[10px] mt-1.5 font-medium ${
                    index === currentStatusIndex ? "text-blue-600" : index < currentStatusIndex ? "text-green-600" : "text-gray-400"
                  }`}>{step}</span>
                </div>
                {index < statusSteps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${index < currentStatusIndex ? "bg-green-300" : "bg-gray-200"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 1. Khách hàng */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">1. Khách hàng</h3>
            <div className="flex items-center gap-2">
              <UserCheck size={14} className="text-green-600" />
              <a href={`/customers/${order.customer?.id}`} className="text-xs text-blue-600 hover:underline">Xem hồ sơ KH</a>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="flex flex-col gap-1"><span className="text-gray-500">Họ tên</span><span className="font-medium text-gray-800">{order.customer?.name}</span></div>
            <div className="flex flex-col gap-1"><span className="text-gray-500">Số điện thoại</span><span className="font-medium text-gray-800">{order.customer?.phone}</span></div>
            <div className="flex flex-col gap-1"><span className="text-gray-500">CCCD</span><span className="font-medium text-gray-800">{order.customer?.cccd || "—"}</span></div>
            <div className="flex flex-col gap-1"><span className="text-gray-500">Email</span><span className="font-medium text-gray-800">{order.customer?.email || "—"}</span></div>
            <div className="flex flex-col gap-1 col-span-2"><span className="text-gray-500">Địa chỉ</span><span className="font-medium text-gray-800">{order.customer?.address || "—"}</span></div>
          </div>
        </div>

        {/* 2. Thông tin xe */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">2. Thông tin xe</h3>
            {order.vehicle && <span className="text-[10px] px-2 py-0.5 rounded bg-purple-50 text-purple-600 font-medium">Đã ghép</span>}
          </div>
          {order.vehicle ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="flex flex-col gap-1"><span className="text-gray-500">Hãng xe</span><span className="font-medium text-gray-800">{order.vehicle.brand}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Loại xe</span><span className="font-medium text-gray-800">{order.vehicle.model}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Phiên bản</span><span className="font-medium text-gray-800">{order.vehicle.version || "—"}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Màu ngoại thất</span><span className="font-medium text-gray-800">{order.vehicle.colorExterior}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Màu nội thất</span><span className="font-medium text-gray-800">{order.vehicle.colorInterior || "—"}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Năm SX</span><span className="font-medium text-gray-800">{order.vehicle.year}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Số khung (VIN)</span><span className="font-medium text-gray-800 font-mono">{order.vehicle.vin}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Số máy</span><span className="font-medium text-gray-800 font-mono">{order.vehicle.engineNumber || "—"}</span></div>
                <div className="flex flex-col gap-1"><span className="text-gray-500">Biển số xe</span><span className={`font-medium ${order.licensePlate ? "text-gray-800" : "text-orange-600 italic"}`}>{order.licensePlate || "Chưa có"}</span></div>
              </div>
              {/* Update license plate */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <input type="text" value={licensePlate} onChange={(e) => setLicensePlate(e.target.value)} placeholder="Nhập biển số xe..." className="flex-1 max-w-xs px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <button disabled={updatingPlate} onClick={async () => {
                    setUpdatingPlate(true);
                    try {
                      const updated = await api.orders.update(order.id, { licensePlate });
                      setOrder({ ...order, licensePlate });
                      alert("Đã cập nhật biển số!");
                    } catch (err) { alert("Lỗi: " + (err as Error).message); }
                    finally { setUpdatingPlate(false); }
                  }} className="px-3 py-2 text-xs font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 disabled:opacity-50">
                    {updatingPlate ? "Đang lưu..." : "Cập nhật biển số"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div>
              <p className="text-xs text-gray-500 italic mb-3">Chưa ghép xe cho đơn hàng này</p>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-xs font-medium text-blue-700 mb-2">Ghép xe từ kho:</p>
                <div className="flex items-center gap-2">
                  <select value={selectedVin} onChange={(e) => setSelectedVin(e.target.value)} className="flex-1 px-3 py-2 text-xs border border-blue-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Chọn xe từ kho (trạng thái: Có sẵn)...</option>
                    {availableVehicles.map((v: any) => (
                      <option key={v.vin} value={v.vin}>{v.vin} — {v.brand} {v.model} {v.version || ""} — {v.colorExterior}</option>
                    ))}
                  </select>
                  <button disabled={!selectedVin || assigning} onClick={async () => {
                    setAssigning(true);
                    try {
                      await api.orders.update(order.id, { vehicleVin: selectedVin, status: "Đã ghép" });
                      // Reload order
                      const updated = await api.orders.get(id);
                      setOrder(updated);
                      setSelectedVin("");
                      alert("Ghép xe thành công!");
                    } catch (err) { alert("Lỗi: " + (err as Error).message); }
                    finally { setAssigning(false); }
                  }} className="px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                    {assigning ? <Loader2 size={14} className="animate-spin" /> : "Xác nhận ghép"}
                  </button>
                </div>
                {availableVehicles.length === 0 && <p className="text-[10px] text-blue-600 mt-2">Không có xe nào trạng thái "Có sẵn" trong kho.</p>}
              </div>
            </div>
          )}
        </div>

        {/* 3. Chính sách bán hàng */}
        {order.promotions && order.promotions.length > 0 && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">3. Chính sách bán hàng</h3>
            <div className="space-y-2">
              {order.promotions.map((op: any) => (
                <div key={op.id} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                  <Tag size={14} className="text-green-600" />
                  <div>
                    <p className="text-xs font-medium text-gray-800">{op.promotion.code} — {op.promotion.name}</p>
                    <p className="text-[10px] text-gray-500">{op.promotion.description || op.promotion.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Thanh toán */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">4. Thanh toán</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-gray-50"><span className="text-gray-500">Giá hợp đồng:</span><span className="font-bold text-gray-800">{formatPrice(order.contractPrice)}</span></div>
              <div className="flex justify-between pb-2 border-b border-gray-50"><span className="text-gray-500">Đợt 1 (Đặt cọc):</span><span className="font-medium text-gray-800">{formatPrice(order.deposit)}</span></div>
              <div className="flex justify-between pb-2 border-b border-gray-50"><span className="text-gray-500">Hình thức đợt 2:</span><span className="font-medium text-gray-800">{order.paymentMethod}</span></div>
              <div className="flex justify-between pb-2 border-b border-gray-50"><span className="text-gray-500">Đợt 2:</span><span className="font-medium text-gray-800">{formatPrice(order.phase2Amount)}</span></div>
              {order.paymentMethod === "Vay ngân hàng" && (
                <div className="flex justify-between pb-2 border-b border-gray-50"><span className="text-gray-500">Giải ngân:</span><span className="font-medium text-orange-600">{formatPrice(order.disbursement)}</span></div>
              )}
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h4 className="text-xs font-semibold text-gray-800 mb-3">Tiến độ thanh toán</h4>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">Đã thanh toán</span>
                <span className="text-xs font-bold text-blue-600">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                <div className={`h-2.5 rounded-full ${progress === 100 ? "bg-green-500" : "bg-blue-500"}`} style={{ width: `${progress}%` }}></div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between"><span className="text-gray-500">Đã thanh toán:</span><span className="font-medium text-green-600">{formatPrice(String(totalPaid))}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Còn lại:</span><span className="font-medium text-orange-600">{formatPrice(String(contractPrice - totalPaid))}</span></div>
              </div>
              {order.payments && order.payments.length > 0 && (
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <p className="text-[10px] font-medium text-gray-500 mb-2">Lịch sử:</p>
                  <div className="space-y-1.5">
                    {order.payments.map((p: any) => (
                      <div key={p.id} className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-600">{new Date(p.paidAt).toLocaleDateString("vi-VN")} — {p.description || "Thanh toán"}</span>
                        <span className="text-[10px] font-medium text-green-600">+{formatPrice(p.amount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5. Xuất chứng từ */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-800">5. Xuất chứng từ</h3>
            <a href="/settings/templates" className="text-[10px] text-blue-600 hover:underline">Quản lý mẫu Word →</a>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button onClick={async () => {
              const res = await fetch(`/api/orders/${order.id}/export`, { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ type: "contract" }) });
              if (res.ok) { const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `HopDong_${order.code}.docx`; a.click(); }
              else alert("Lỗi: Chưa có file mẫu hợp đồng. Upload tại Cài đặt → Mẫu chứng từ.");
            }} className="flex items-center justify-center gap-2 py-3 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
              <FileText size={16} /> Tạo hợp đồng mua bán
            </button>
            <button onClick={async () => {
              const res = await fetch(`/api/orders/${order.id}/export`, { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ type: "disbursement" }) });
              if (res.ok) { const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `GiaiNgan_${order.code}.docx`; a.click(); }
              else alert("Lỗi: Chưa có file mẫu giải ngân. Upload tại Cài đặt → Mẫu chứng từ.");
            }} className="flex items-center justify-center gap-2 py-3 text-xs font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors">
              <FileText size={16} /> Đề nghị giải ngân
            </button>
            <button onClick={async () => {
              const res = await fetch(`/api/orders/${order.id}/export`, { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ type: "handover" }) });
              if (res.ok) { const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `BanGiao_${order.code}.docx`; a.click(); }
              else alert("Lỗi: Chưa có file mẫu bàn giao. Upload tại Cài đặt → Mẫu chứng từ.");
            }} className="flex items-center justify-center gap-2 py-3 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors">
              <FileText size={16} /> Biên bản bàn giao xe
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">Tự động thay thế placeholder trong file Word mẫu. Cần upload mẫu .docx tại Cài đặt → Mẫu chứng từ.</p>
        </div>

        {/* 6. Đính kèm */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">6. Đính kèm file</h3>
            <label className="flex items-center gap-1 px-3 py-1.5 text-xs text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 cursor-pointer">
              <Upload size={12} /> Tải lên
              <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const formData = new FormData();
                formData.append("file", file);
                try {
                  const res = await fetch(`/api/orders/${order.id}/attachments`, { method: "POST", body: formData });
                  if (res.ok) {
                    const newFile = await res.json();
                    setOrder({ ...order, attachments: [newFile, ...(order.attachments || [])] });
                  } else { alert("Upload thất bại"); }
                } catch { alert("Lỗi upload"); }
                e.target.value = "";
              }} />
            </label>
          </div>
          {order.attachments && order.attachments.length > 0 ? (
            <div className="space-y-2">
              {order.attachments.map((file: any) => (
                <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 group">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${file.fileType === "pdf" ? "bg-red-50" : "bg-blue-50"}`}>
                      {file.fileType === "pdf" ? <FileText size={16} className="text-red-500" /> : <Image size={16} className="text-blue-500" />}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800">{file.fileName}</p>
                      <p className="text-[10px] text-gray-500">{file.fileSize || ""} • {new Date(file.createdAt).toLocaleDateString("vi-VN")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Download size={14} /></button>
                    <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic mb-3">Chưa có file đính kèm</p>
          )}
          <div className="mt-3 border-2 border-dashed border-gray-200 rounded-lg p-4 text-center hover:border-blue-300 cursor-pointer">
            <Paperclip size={20} className="mx-auto text-gray-400 mb-1" />
            <p className="text-[10px] text-gray-500">Kéo thả file hoặc click để chọn</p>
            <p className="text-[10px] text-gray-400">PDF, JPG, PNG — Tối đa 10MB</p>
          </div>
        </div>
      </main>
    </div>
  );
}
