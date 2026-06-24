"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Save, Search, UserCheck, UserPlus, Calculator, Tag, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function NewOrderPage() {
  const router = useRouter();

  // Customer
  const [phone, setPhone] = useState("");
  const [customerFound, setCustomerFound] = useState<any>(null);
  const [searched, setSearched] = useState(false);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [searching, setSearching] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: "", cccd: "", email: "", address: "" });

  // Vehicle
  const [vehicle, setVehicle] = useState({ brand: "", model: "", version: "", colorExterior: "", colorInterior: "", year: "" });

  // Promotions
  const [promotions, setPromotions] = useState<any[]>([]);
  const [selectedPromotions, setSelectedPromotions] = useState<string[]>([]);

  // Payment
  const [contractPrice, setContractPrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [phase2, setPhase2] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [note, setNote] = useState("");

  // Submit
  const [submitting, setSubmitting] = useState(false);

  // Load promotions from API
  useEffect(() => {
    api.promotions.list().then((data) => {
      setPromotions(data.filter((p: any) => p.active));
    });
  }, []);

  const handleSearch = async () => {
    if (!phone.trim()) return;
    setSearching(true);
    try {
      const res = await api.customers.list(`search=${phone.replace(/\s/g, "")}`);
      const found = res.data?.[0] || null;
      setCustomerFound(found);
      setSearched(true);
      setIsNewCustomer(!found);
    } catch {
      setCustomerFound(null);
      setSearched(true);
      setIsNewCustomer(true);
    } finally {
      setSearching(false);
    }
  };

  const parseNumber = (val: string) => parseInt(val.replace(/[^0-9]/g, "")) || 0;
  const disbursement = Math.max(0, parseNumber(contractPrice) - parseNumber(deposit) - parseNumber(phase2));
  const formatCurrency = (num: number) => num === 0 ? "0" : num.toLocaleString("vi-VN");

  const togglePromotion = (id: string) => {
    setSelectedPromotions((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    // Validation
    if (!customerFound && !newCustomer.name) {
      alert("Vui lòng tìm hoặc nhập thông tin khách hàng");
      return;
    }
    if (!vehicle.brand || !vehicle.model) {
      alert("Vui lòng nhập thông tin xe");
      return;
    }
    if (!contractPrice) {
      alert("Vui lòng nhập giá hợp đồng");
      return;
    }

    setSubmitting(true);
    try {
      // Step 1: Create customer if new
      let customerId = customerFound?.id;
      if (isNewCustomer) {
        const created = await api.customers.create({
          name: newCustomer.name,
          phone: phone.replace(/\s/g, ""),
          cccd: newCustomer.cccd || null,
          email: newCustomer.email || null,
          address: newCustomer.address || null,
        });
        customerId = created.id;
      }

      // Step 2: Create order
      const orderData = {
        customerId,
        contractPrice: parseNumber(contractPrice),
        deposit: parseNumber(deposit),
        phase2Amount: parseNumber(phase2),
        paymentMethod: paymentMethod === "cash" ? "Trả thẳng" : "Vay ngân hàng",
        disbursement: paymentMethod === "loan" ? disbursement : null,
        note: note || null,
        promotionIds: selectedPromotions,
      };

      const order = await api.orders.create(orderData);

      alert(`Đơn hàng ${order.code} đã được tạo thành công!`);
      router.push("/orders");
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <a href="/orders" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft size={18} className="text-gray-600" /></a>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Tạo đơn hàng mới</h2>
              <p className="text-xs text-gray-500">Nhập SĐT khách hàng để bắt đầu</p>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {submitting ? "Đang lưu..." : "Lưu ơn hàng"}
          </button>
        </div>

        {/* Step 1: Customer */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">1. Tìm khách hàng</h3>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setSearched(false); setCustomerFound(null); setIsNewCustomer(false); }}
                placeholder="Nhập số điện thoại khách hàng..."
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <button onClick={handleSearch} disabled={searching} className="px-4 py-2.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {searching ? "Đang tìm..." : "Tìm kiếm"}
            </button>
          </div>

          {searched && customerFound && (
            <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <UserCheck size={16} className="text-green-600" />
                <span className="text-xs font-medium text-green-700">Đã tìm thấy khách hàng trong hệ thống</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex justify-between"><span className="text-gray-500">Mã KH:</span><span className="font-medium text-gray-800">{customerFound.code}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Họ tên:</span><span className="font-medium text-gray-800">{customerFound.name}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">SĐT:</span><span className="font-medium text-gray-800">{customerFound.phone}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">CCCD:</span><span className="font-medium text-gray-800">{customerFound.cccd || "—"}</span></div>
                <div className="flex justify-between col-span-2"><span className="text-gray-500">Địa chỉ:</span><span className="font-medium text-gray-800">{customerFound.address || "—"}</span></div>
              </div>
            </div>
          )}

          {searched && !customerFound && (
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-3 p-3 bg-yellow-50 border border-yellow-100 rounded-lg">
                <UserPlus size={16} className="text-yellow-600" />
                <span className="text-xs font-medium text-yellow-700">Không tìm thấy — Nhập thông tin khách hàng mới</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Họ tên *</label>
                  <input type="text" value={newCustomer.name} onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nhập họ tên" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">SĐT *</label>
                  <input type="text" value={phone} readOnly className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">CCCD</label>
                  <input type="text" value={newCustomer.cccd} onChange={(e) => setNewCustomer({...newCustomer, cccd: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Số CCCD" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input type="email" value={newCustomer.email} onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email@example.com" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Địa chỉ</label>
                  <input type="text" value={newCustomer.address} onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Địa chỉ" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 2: Vehicle */}
        {(customerFound || isNewCustomer) && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">2. Thông tin xe</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Hãng xe *</label>
                <select value={vehicle.brand} onChange={(e) => setVehicle({...vehicle, brand: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">Chọn hãng xe</option>
                  <option>Vinfast</option><option>Toyota</option><option>Hyundai</option><option>Mazda</option><option>Kia</option><option>Honda</option><option>Ford</option><option>Mitsubishi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Loại xe *</label>
                <input type="text" value={vehicle.model} onChange={(e) => setVehicle({...vehicle, model: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Morning, Vios..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Phiên bản</label>
                <input type="text" value={vehicle.version} onChange={(e) => setVehicle({...vehicle, version: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Luxury, Premium..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Màu ngoại thất *</label>
                <input type="text" value={vehicle.colorExterior} onChange={(e) => setVehicle({...vehicle, colorExterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Trắng, Đen..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Màu nội thất</label>
                <input type="text" value={vehicle.colorInterior} onChange={(e) => setVehicle({...vehicle, colorInterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Đen, Be..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Năm SX *</label>
                <select value={vehicle.year} onChange={(e) => setVehicle({...vehicle, year: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">Chọn năm</option><option>2024</option><option>2025</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Promotions (from API) */}
        {(customerFound || isNewCustomer) && promotions.length > 0 && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-800">3. Chính sách bán hàng</h3>
              <a href="/settings/promotions" className="text-[10px] text-blue-600 hover:underline">Quản lý CS →</a>
            </div>
            <p className="text-[10px] text-gray-400 mb-3">Chọn các chính sách áp dụng (chỉ mang tính thông tin)</p>
            <div className="space-y-2">
              {promotions.map((promo) => (
                <label key={promo.id} className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors border ${selectedPromotions.includes(promo.id) ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-transparent hover:bg-blue-50 hover:border-blue-200"}`}>
                  <input
                    type="checkbox"
                    checked={selectedPromotions.includes(promo.id)}
                    onChange={() => togglePromotion(promo.id)}
                    className="w-4 h-4 mt-0.5 text-blue-600 rounded"
                  />
                  <div>
                    <p className="text-xs font-medium text-gray-800">{promo.code} — {promo.name}</p>
                    <p className="text-[10px] text-gray-500">{promo.vehicles || ""} • {promo.value}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {(customerFound || isNewCustomer) && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">4. Thanh toán</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Giá hợp đồng *</label>
                  <input type="text" value={contractPrice} onChange={(e) => setContractPrice(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: 390000000" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Đợt 1 — Đặt cọc *</label>
                  <input type="text" value={deposit} onChange={(e) => setDeposit(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: 50000000" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Hình thức đợt 2 *</label>
                  <div className="flex items-center gap-4 mt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" value="cash" checked={paymentMethod === "cash"} onChange={() => setPaymentMethod("cash")} className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-gray-700">Trả thẳng</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" value="loan" checked={paymentMethod === "loan"} onChange={() => setPaymentMethod("loan")} className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-gray-700">Trả góp</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Đợt 2 — {paymentMethod === "cash" ? "Trả thẳng" : "Khách trả"} *</label>
                  <input type="text" value={phase2} onChange={(e) => setPhase2(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: 100000000" />
                </div>
                {paymentMethod === "loan" && (
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Giải ngân (NH)</label>
                    <div className="px-3 py-2.5 text-sm font-bold text-orange-700 bg-orange-50 border border-orange-200 rounded-lg">
                      {formatCurrency(disbursement)} đ
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator size={16} className="text-blue-600" />
                  <h4 className="text-xs font-semibold text-gray-800">Tổng kết</h4>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between pb-2 border-b border-gray-200"><span className="text-gray-500">Giá HĐ:</span><span className="font-bold text-gray-800">{formatCurrency(parseNumber(contractPrice))} đ</span></div>
                  <div className="flex justify-between pb-2 border-b border-gray-200"><span className="text-gray-500">Đặt cọc:</span><span className="font-medium text-green-600">{formatCurrency(parseNumber(deposit))} đ</span></div>
                  <div className="flex justify-between pb-2 border-b border-gray-200"><span className="text-gray-500">Đợt 2:</span><span className="font-medium text-green-600">{formatCurrency(parseNumber(phase2))} đ</span></div>
                  {paymentMethod === "loan" && <div className="flex justify-between pb-2 border-b border-gray-200"><span className="text-gray-500">Giải ngân:</span><span className="font-medium text-orange-600">{formatCurrency(disbursement)} đ</span></div>}
                  <div className="flex justify-between pt-2"><span className="font-semibold">Hình thức:</span><span className={`font-bold ${paymentMethod === "loan" ? "text-orange-700" : "text-blue-700"}`}>{paymentMethod === "cash" ? "Trả thẳng" : "Trả góp"}</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Note */}
        {(customerFound || isNewCustomer) && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">5. Ghi chú</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
              placeholder="Ghi chú thêm về đơn hàng..."
            />
          </div>
        )}
      </main>
    </div>
  );
}
