"use client";

import { useState } from "react";

interface ProductRow {
  id: number;
  name: string;
  group: string;
  hasSn: boolean;
  isService: boolean;
  stock: number | null; // null = ∞ (Service)
  minAlert: number | null;
}

const INITIAL_PRODUCTS: ProductRow[] = [
  { id: 1, name: "Scanner Pro X-500 (2D)", group: "Hardware", hasSn: true, isService: false, stock: 42, minAlert: 10 },
  { id: 2, name: "Thermal Label Printer TP-80", group: "Hardware", hasSn: true, isService: false, stock: 6, minAlert: 10 },
  { id: 3, name: "SmartStock LAN License (5 User)", group: "Software", hasSn: true, isService: false, stock: 18, minAlert: 5 },
  { id: 4, name: "Ribbon Wax/Resin 110x300m", group: "Accessory", hasSn: false, isService: false, stock: 120, minAlert: 30 },
  { id: 5, name: "บริการติดตั้งและ Training หน้างาน", group: "Service", hasSn: false, isService: true, stock: null, minAlert: null },
  { id: 6, name: "สัญญาบำรุงรักษา (MA) รายปี", group: "Service", hasSn: false, isService: true, stock: null, minAlert: null },
];

const PRODUCT_GROUPS = ["Hardware", "Software", "Accessory", "Service"];

function getStatus(p: ProductRow) {
  if (p.isService) {
    return { label: "บริการ", cls: "bg-indigo-50 text-indigo-600" };
  }
  if (p.minAlert !== null && p.stock !== null && p.stock <= p.minAlert) {
    return { label: "ใกล้หมด", cls: "bg-rose-50 text-rose-600" };
  }
  return { label: "ปกติ", cls: "bg-emerald-50 text-emerald-700" };
}

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>(INITIAL_PRODUCTS);
  const [openModal, setOpenModal] = useState(false);

  // Modal state
  const [refProductId, setRefProductId] = useState<string>("1");
  const [name, setName] = useState("");
  const [group, setGroup] = useState("Hardware");
  const [hasSn, setHasSn] = useState(false);
  const [isService, setIsService] = useState(false);
  const [stock, setStock] = useState(0);
  const [minAlert, setMinAlert] = useState(5);

  function openAddModal() {
    setRefProductId(String(products[0]?.id ?? ""));
    setName("");
    setGroup("Hardware");
    setHasSn(false);
    setIsService(false);
    setStock(0);
    setMinAlert(5);
    setOpenModal(true);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    const newRow: ProductRow = {
      id: Date.now(),
      name: name.trim(),
      group,
      hasSn,
      isService,
      stock: isService ? null : Number(stock || 0),
      minAlert: isService ? null : Number(minAlert || 0),
    };

    setProducts((prev) => [...prev, newRow]);
    setOpenModal(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">รายการสินค้า & สต็อก</h1>
          <p className="text-sm text-slate-500">ตรวจสอบจำนวนคงเหลือ ธงสินค้ามี S/N และเกณฑ์แจ้งเตือน Min Stock</p>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 shadow-sm"
        >
          + เพิ่มสินค้าใหม่
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">ชื่อสินค้า</th>
              <th className="px-4 py-3">กลุ่มสินค้า</th>
              <th className="px-4 py-3 text-center">มี S/N</th>
              <th className="px-4 py-3 text-center">สินค้าบริการ</th>
              <th className="px-4 py-3 text-right">คงเหลือ</th>
              <th className="px-4 py-3 text-right">เกณฑ์แจ้งเตือน (MIN)</th>
              <th className="px-4 py-3 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => {
              const status = getStatus(p);
              const isLow =
                !p.isService &&
                p.minAlert !== null &&
                p.stock !== null &&
                p.stock <= p.minAlert;

              return (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">{p.name}</td>
                  <td className="px-4 py-3 text-slate-600">{p.group}</td>
                  <td className="px-4 py-3 text-center">{p.hasSn ? "✅" : "—"}</td>
                  <td className="px-4 py-3 text-center">{p.isService ? "✅" : "—"}</td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      isLow ? "text-rose-600" : "text-slate-900"
                    }`}
                  >
                    {p.isService ? "∞" : p.stock}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {p.isService ? "-" : p.minAlert}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.cls}`}>
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal เพิ่มสินค้าใหม่ */}
      {openModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">เพิ่มสินค้าใหม่</h2>
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">
                  ที่มีอยู่เดิม (เลือกอ้างอิงถ้ามี)
                </label>
                <select
                  value={refProductId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setRefProductId(id);
                    const found = products.find((x) => String(x.id) === id);
                    if (found) {
                      setGroup(found.group);
                      setHasSn(found.hasSn);
                      setIsService(found.isService);
                    }
                  }}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={String(p.id)}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">ชื่อสินค้า *</label>
                <input
                  placeholder="ระบุชื่อสินค้า..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">กลุ่มสินค้า *</label>
                <select
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                >
                  {PRODUCT_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-6 text-sm text-slate-700 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasSn}
                    onChange={(e) => setHasSn(e.target.checked)}
                  />
                  สินค้ามี S/N
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isService}
                    onChange={(e) => setIsService(e.target.checked)}
                  />
                  สินค้าบริการ
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">จำนวนคงเหลือ</label>
                  <input
                    type="number"
                    min={0}
                    disabled={isService}
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full border rounded-lg px-3 py-2 text-sm disabled:bg-slate-100 disabled:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    เตือนเมื่อสินค้าเหลือ (Min)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={isService}
                    value={minAlert}
                    onChange={(e) => setMinAlert(Number(e.target.value))}
                    className="w-full border rounded-lg px-3 py-2 text-sm disabled:bg-slate-100 disabled:text-slate-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                บันทึกสินค้า
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}