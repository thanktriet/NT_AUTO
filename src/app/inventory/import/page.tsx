"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Save, Upload, FileSpreadsheet, Download, CheckCircle2, AlertCircle, Table, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const emptyForm = { vin: "", brand: "", model: "", version: "", colorExterior: "", colorInterior: "", year: "", engineNumber: "", fuel: "Xăng", km: "0", priceImport: "", priceList: "", importSource: "", locationId: "" };

export default function ImportInventoryPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"manual" | "excel">("manual");
  const [form, setForm] = useState(emptyForm);
  const [locations, setLocations] = useState<any[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);

  // Excel import state
  const [excelData, setExcelData] = useState<any[]>([]);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<any>(null);

  useEffect(() => {
    api.locations.list().then(setLocations);
    fetch("/api/sources").then(r => r.json()).then(setSources);
  }, []);

  const handleManualSave = async () => {
    if (!form.vin || !form.brand || !form.model || !form.colorExterior || !form.year) {
      alert("Vui lòng nhập VIN, hãng xe, dòng xe, màu ngoại thất và năm SX");
      return;
    }
    setSaving(true);
    try {
      await api.vehicles.create({
        vin: form.vin,
        brand: form.brand,
        model: form.model,
        version: form.version || null,
        colorExterior: form.colorExterior,
        colorInterior: form.colorInterior || null,
        year: parseInt(form.year),
        engineNumber: form.engineNumber || null,
        fuel: form.fuel || null,
        km: parseInt(form.km) || 0,
        priceImport: form.priceImport ? parseInt(form.priceImport.replace(/[^0-9]/g, "")) : null,
        priceList: form.priceList ? parseInt(form.priceList.replace(/[^0-9]/g, "")) : null,
        importSource: form.importSource || null,
        locationId: form.locationId || null,
      });
      alert("Đã nhập xe vào kho thành công!");
      router.push("/inventory");
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleExcelFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Read CSV/Excel - simplified: parse CSV format
    const text = await file.text();
    const lines = text.split("\n").filter(l => l.trim());
    if (lines.length < 2) { alert("File rỗng hoặc không đúng format"); return; }

    const headers = lines[0].split(",").map(h => h.trim().replace(/"/g, ""));
    const rows = lines.slice(1).map(line => {
      const cols = line.split(",").map(c => c.trim().replace(/"/g, ""));
      return {
        vin: cols[0] || "",
        brand: cols[1] || "",
        model: cols[2] || "",
        colorExterior: cols[3] || "",
        colorInterior: cols[4] || "",
        year: parseInt(cols[5]) || 2024,
        engineNumber: cols[6] || "",
        fuel: cols[7] || "Xăng",
        priceImport: parseInt(cols[8]) || null,
        priceList: parseInt(cols[9]) || null,
        importSource: cols[10] || "",
        valid: !!(cols[0] && cols[1] && cols[2] && cols[3] && cols[5]),
      };
    });

    setExcelData(rows);
    setImportResult(null);
  };

  const handleExcelImport = async () => {
    const validRows = excelData.filter(r => r.valid);
    if (validRows.length === 0) { alert("Không có dòng hợp lệ để import"); return; }

    setImporting(true);
    try {
      const result = await api.vehicles.import({
        vehicles: validRows.map(r => ({
          vin: r.vin, brand: r.brand, model: r.model,
          colorExterior: r.colorExterior, colorInterior: r.colorInterior,
          year: r.year, engineNumber: r.engineNumber, fuel: r.fuel,
          priceImport: r.priceImport, priceList: r.priceList,
          importSource: r.importSource,
        })),
      });
      setImportResult(result);
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <a href="/inventory" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft size={18} className="text-gray-600" /></a>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Nhập kho xe</h2>
              <p className="text-xs text-gray-500">Thêm xe mới bằng form hoặc import file</p>
            </div>
          </div>
          {mode === "manual" && (
            <button onClick={handleManualSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? "Đang lưu..." : "Lưu vào kho"}
            </button>
          )}
        </div>

        {/* Mode toggle */}
        <div className="flex items-center gap-2 mb-6">
          <button onClick={() => setMode("manual")} className={`flex items-center gap-2 px-4 py-2.5 text-sm rounded-lg ${mode === "manual" ? "bg-blue-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}>
            <Save size={14} /> Nhập thủ công
          </button>
          <button onClick={() => setMode("excel")} className={`flex items-center gap-2 px-4 py-2.5 text-sm rounded-lg ${mode === "excel" ? "bg-blue-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}>
            <FileSpreadsheet size={14} /> Import từ file
          </button>
        </div>

        {mode === "manual" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Thông tin xe</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Số VIN (Key chính) *</label>
                  <input type="text" value={form.vin} onChange={(e) => setForm({...form, vin: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="RLVFAE224PV..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Hãng xe *</label>
                    <select value={form.brand} onChange={(e) => setForm({...form, brand: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">Chọn</option><option>Vinfast</option><option>Toyota</option><option>Hyundai</option><option>Mazda</option><option>Kia</option><option>Honda</option><option>Ford</option></select></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Dòng xe *</label><input type="text" value={form.model} onChange={(e) => setForm({...form, model: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="VF8 Plus" /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Phiên bản</label><input type="text" value={form.version} onChange={(e) => setForm({...form, version: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="Plus, Luxury..." /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Năm SX *</label><input type="number" value={form.year} onChange={(e) => setForm({...form, year: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="2024" /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Màu ngoại thất *</label><input type="text" value={form.colorExterior} onChange={(e) => setForm({...form, colorExterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="Xanh dương" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Màu nội thất</label><input type="text" value={form.colorInterior} onChange={(e) => setForm({...form, colorInterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="Đen" /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Số máy</label><input type="text" value={form.engineNumber} onChange={(e) => setForm({...form, engineNumber: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="Số máy" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Km ODO</label><input type="text" value={form.km} onChange={(e) => setForm({...form, km: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="0" /></div>
                </div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Vị trí xe</label>
                  <select value={form.locationId} onChange={(e) => setForm({...form, locationId: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
                    <option value="">Chọn vị trí</option>
                    {locations.map((loc: any) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
                  </select></div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Giá & Nguồn gốc</h3>
              <div className="space-y-4">
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Giá bán</label><input type="text" value={form.priceImport} onChange={(e) => setForm({...form, priceImport: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="1100000000" /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Nguồn xe</label>
                  <select value={form.importSource} onChange={(e) => setForm({...form, importSource: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">Chọn</option>{sources.map((s: any) => <option key={s.id} value={s.name}>{s.name}</option>)}</select></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Km ODO</label><input type="text" value={form.km} onChange={(e) => setForm({...form, km: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="0" /></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Upload */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Import từ file CSV</h3>
              <label className="block border-2 border-dashed border-blue-200 rounded-lg p-8 text-center hover:border-blue-400 bg-blue-50/50 cursor-pointer">
                <FileSpreadsheet size={40} className="mx-auto text-blue-500 mb-3" />
                <p className="text-sm font-medium text-gray-700">Kéo thả file hoặc click để chọn</p>
                <p className="text-xs text-gray-500 mt-1">Hỗ trợ .csv — Cột: VIN, Hãng, Dòng, Màu ngoại, Màu nội, Năm, Số máy, Nhiên liệu, Giá nhập, Giá NMY, Nguồn</p>
                <input type="file" accept=".csv" className="hidden" onChange={handleExcelFile} />
              </label>

              {/* Download template */}
              <div className="mt-4 flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Table size={16} className="text-green-600" />
                  <div>
                    <p className="text-xs font-medium text-gray-800">Tải file mẫu CSV</p>
                    <p className="text-[10px] text-gray-500">Format: VIN,Hãng,Dòng xe,Màu ngoại,Màu nội,Năm,Số máy,Nhiên liệu,Giá nhập,Giá NMY,Nguồn</p>
                  </div>
                </div>
                <a href="/templates/vehicle_import_template.csv" download className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-green-700 bg-green-100 rounded-lg hover:bg-green-200">
                  <Download size={12} /> Tải mẫu
                </a>
              </div>
            </div>

            {/* Preview */}
            {excelData.length > 0 && (
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-800">Xem trước ({excelData.length} dòng)</h3>
                </div>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full text-left min-w-[800px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">#</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">VIN</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">Hãng</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">Dòng</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">Màu</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">Năm</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">Giá NMY</th>
                        <th className="px-3 py-2 text-[10px] font-medium text-gray-500">OK</th>
                      </tr>
                    </thead>
                    <tbody>
                      {excelData.map((row, i) => (
                        <tr key={i} className={`border-b border-gray-50 ${!row.valid ? "bg-red-50/50" : ""}`}>
                          <td className="px-3 py-2 text-xs text-gray-400">{i + 1}</td>
                          <td className="px-3 py-2 text-xs font-mono text-blue-600">{row.vin}</td>
                          <td className="px-3 py-2 text-xs">{row.brand}</td>
                          <td className="px-3 py-2 text-xs">{row.model}</td>
                          <td className="px-3 py-2 text-xs">{row.colorExterior}</td>
                          <td className="px-3 py-2 text-xs">{row.year}</td>
                          <td className="px-3 py-2 text-xs">{row.priceList ? row.priceList.toLocaleString() : "—"}</td>
                          <td className="px-3 py-2">
                            {row.valid
                              ? <span className="inline-flex items-center gap-1 text-[10px] text-green-700"><CheckCircle2 size={10} /> OK</span>
                              : <span className="inline-flex items-center gap-1 text-[10px] text-red-700"><AlertCircle size={10} /> Thiếu</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1 text-green-700"><CheckCircle2 size={12} /> {excelData.filter(r => r.valid).length} hợp lệ</span>
                    <span className="flex items-center gap-1 text-red-700"><AlertCircle size={12} /> {excelData.filter(r => !r.valid).length} lỗi</span>
                  </div>
                  <button onClick={handleExcelImport} disabled={importing} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
                    {importing ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                    {importing ? "Đang import..." : `Import ${excelData.filter(r => r.valid).length} xe`}
                  </button>
                </div>

                {importResult && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-lg">
                    <p className="text-xs font-medium text-green-700">✅ Import thành công {importResult.success} xe</p>
                    {importResult.errors?.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {importResult.errors.map((err: any, i: number) => (
                          <p key={i} className="text-[10px] text-red-600">❌ {err.vin}: {err.error}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
