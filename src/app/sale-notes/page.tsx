"use client";

import { useMemo, useState } from "react";

interface SaleNoteItem {
  id: number;
  product: string;
  note: string;
  qty: number;
  price: number;
}

interface SaleNoteRow {
  id: number;
  date: string;
  ref: string;
  company: string;
  contact: string;
  phone: string;
  sale: string;
  amount: number;
  status: "อนุมัติแล้ว" | "รอดำเนินการ" | "ส่งมอบแล้ว";
}

const SALES_FILTER = ["ทั้งหมด", "ดวงฤติ", "จันทนา", "พัชรา", "บริการ", "Easy Tech"];

const INITIAL_NOTES: SaleNoteRow[] = [
  { id: 1, date: "2026-12-16", ref: "TCT", company: "บจก. สยามออโตเมชั่น แอนด์ ซิสเต็มส์", contact: "คุณสมชาย วัฒนา", phone: "02-415-8890", sale: "ดวงฤติ", amount: 485000, status: "อนุมัติแล้ว" },
  { id: 2, date: "2026-12-15", ref: "IE", company: "บจก. ไทยพรีซิชั่น พาร์ทส", contact: "คุณวิภาดา ศรีสุข", phone: "02-712-3341", sale: "พัชรา", amount: 198000, status: "รอดำเนินการ" },
  { id: 3, date: "2026-12-14", ref: "TCT", company: "บจก. บูรพา อุตสาหกรรม", contact: "คุณณัฐพล รัตนโชติ", phone: "038-219-400", sale: "จันทนา", amount: 320000, status: "ส่งมอบแล้ว" },
  { id: 4, date: "2026-12-12", ref: "SV", company: "บจก. เมโทร โลจิสติกส์ กรุ๊ป", contact: "คุณกนกวรรณ ชัยยศ", phone: "02-901-5521", sale: "บริการ", amount: 85000, status: "ส่งมอบแล้ว" },
  { id: 5, date: "2026-12-10", ref: "EZ", company: "บจก. อีซี่ รีเทล โซลูชั่น", contact: "คุณเอกชัย ทองดี", phone: "081-554-9902", sale: "Easy Tech", amount: 145000, status: "อนุมัติแล้ว" },
];

const PRODUCT_OPTIONS = [
  { name: "Scanner Pro X-500 (2D)", price: 15000 },
  { name: "Thermal Label Printer TP-80", price: 8500 },
  { name: "SmartStock LAN License (5 User)", price: 45000 },
  { name: "บริการติดตั้งและ Training หน้างาน", price: 12000 },
];

function statusClass(status: SaleNoteRow["status"]) {
  if (status === "อนุมัติแล้ว") return "bg-emerald-50 text-emerald-700";
  if (status === "รอดำเนินการ") return "bg-amber-50 text-amber-700";
  return "bg-sky-50 text-sky-700";
}

export default function SaleNotesPage() {
  const [notes, setNotes] = useState<SaleNoteRow[]>(INITIAL_NOTES);
  const [selectedSale, setSelectedSale] = useState("ทั้งหมด");
  const [openModal, setOpenModal] = useState(false);

  // Modal Form State
  const [docDate, setDocDate] = useState("2026-12-17");
  const [poNo, setPoNo] = useState("");
  const [paymentTerm, setPaymentTerm] = useState("เงินสด");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [customerType, setCustomerType] = useState("ลูกค้าเก่า");
  const [leadSource, setLeadSource] = useState("Website");
  const [saleRef, setSaleRef] = useState("ดวงฤติ (TCT)");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [focText, setFocText] = useState("");
  const [hasTraining, setHasTraining] = useState(false);
  const [hasInstall, setHasInstall] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [rebate, setRebate] = useState(0);
  const [rebatePayTo, setRebatePayTo] = useState("");
  const [items, setItems] = useState<SaleNoteItem[]>([
    { id: 1, product: "Scanner Pro X-500 (2D)", note: "", qty: 1, price: 15000 },
  ]);

  const filteredNotes = useMemo(() => {
    if (selectedSale === "ทั้งหมด") return notes;
    return notes.filter((n) => n.sale === selectedSale);
  }, [notes, selectedSale]);

  const subTotal = useMemo(
    () => items.reduce((s, it) => s + Number(it.qty || 0) * Number(it.price || 0), 0),
    [items]
  );
  const netTotal = Math.max(0, subTotal - Number(discount || 0) - Number(rebate || 0));

  function addItemRow() {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), product: PRODUCT_OPTIONS[0].name, note: "", qty: 1, price: PRODUCT_OPTIONS[0].price },
    ]);
  }

  function removeItemRow(id: number) {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function updateItem(id: number, patch: Partial<SaleNoteItem>) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!company.trim() || !contact.trim()) return;

    const saleName = saleRef.split(" (")[0];
    const refMatch = saleRef.match(/\(([^)]+)\)/);
    const refCode = refMatch ? refMatch[1] : "TCT";

    const newRow: SaleNoteRow = {
      id: notes.length + 1,
      date: docDate,
      ref: refCode,
      company: company.trim(),
      contact: contact.trim(),
      phone: phone.trim() || "-",
      sale: saleName,
      amount: netTotal,
      status: "รอดำเนินการ",
    };

    setNotes((prev) => [newRow, ...prev]);
    setOpenModal(false);
    setCompany("");
    setContact("");
    setPhone("");
    setAddress("");
    setPoNo("");
    setDiscount(0);
    setRebate(0);
    setRebatePayTo("");
    setFocText("");
    setHasTraining(false);
    setHasInstall(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sale Note (บันทึกการขาย)</h1>
          <p className="text-sm text-slate-500">จัดการใบสั่งขาย รายการสินค้า ของแถม (F.o.c.) และส่วนลดจ่าย</p>
        </div>
        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 shadow-sm"
        >
          + เพิ่ม Sale Note
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-500 mr-1">กรองพนักงานขาย:</span>
        {SALES_FILTER.map((s) => (
          <button
            key={s}
            onClick={() => setSelectedSale(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
              selectedSale === s
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">ลำดับ</th>
              <th className="px-4 py-3">วันที่</th>
              <th className="px-4 py-3">REF.</th>
              <th className="px-4 py-3">ชื่อบริษัท</th>
              <th className="px-4 py-3">ผู้ติดต่อ</th>
              <th className="px-4 py-3">เบอร์โทร</th>
              <th className="px-4 py-3">พนักงานขาย</th>
              <th className="px-4 py-3 text-right">ยอดเงิน (บาท)</th>
              <th className="px-4 py-3 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredNotes.map((row, idx) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{row.date}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                    {row.ref}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">{row.company}</td>
                <td className="px-4 py-3 text-slate-600">{row.contact}</td>
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{row.phone}</td>
                <td className="px-4 py-3 text-slate-700">{row.sale}</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-900">
                  {row.amount.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal เพิ่ม Sale Note */}
      {openModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-slate-900">เพิ่ม Sale Note (บันทึกการขาย)</h2>
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">วันที่เปิดเอกสาร *</label>
                  <input type="date" value={docDate} onChange={(e) => setDocDate(e.target.value)} required className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">เลขที่ PO</label>
                  <input placeholder="PO-2569-XXXX" value={poNo} onChange={(e) => setPoNo(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">เงื่อนไขการชำระเงิน</label>
                  <select value={paymentTerm} onChange={(e) => setPaymentTerm(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                    <option>เงินสด</option>
                    <option>เครดิต 15 วัน</option>
                    <option>เครดิต 30 วัน</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">วันส่งสินค้า</label>
                  <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>

              {/* Customer Box */}
              <div className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50/40">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">ประเภทลูกค้า</label>
                    <select value={customerType} onChange={(e) => setCustomerType(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                      <option>ลูกค้าเก่า</option>
                      <option>ลูกค้าใหม่</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">แหล่งที่มาลูกค้า</label>
                    <select value={leadSource} onChange={(e) => setLeadSource(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                      <option>Website</option>
                      <option>Direct Call</option>
                      <option>Direct Mail</option>
                      <option>แนะนำ (Referral)</option>
                      <option>โฆษณา (Ads)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">พนักงานขาย / Ref.</label>
                    <select value={saleRef} onChange={(e) => setSaleRef(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                      <option>ดวงฤติ (TCT)</option>
                      <option>จันทนา (TCT)</option>
                      <option>พัชรา (IE)</option>
                      <option>บริการ (SV)</option>
                      <option>Easy Tech (EZ)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs text-slate-500 mb-1">ชื่อบริษัท *</label>
                    <input placeholder="บริษัท..." value={company} onChange={(e) => setCompany(e.target.value)} required className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">ผู้ติดต่อ *</label>
                    <input placeholder="คุณ..." value={contact} onChange={(e) => setContact(e.target.value)} required className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">โทรศัพท์</label>
                    <input placeholder="02-xxx-xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1">ที่อยู่</label>
                  <input placeholder="ที่อยู่สำหรับออกบิลและจัดส่ง" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-800 text-sm">รายการสินค้า</h3>
                  <button type="button" onClick={addItemRow} className="text-sm text-blue-600 font-medium hover:underline">
                    + เพิ่มแถวสินค้า
                  </button>
                </div>

                <div className="space-y-2">
                  {items.map((it) => {
                    const rowSum = Number(it.qty || 0) * Number(it.price || 0);
                    return (
                      <div key={it.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center border rounded-lg p-2.5">
                        <select
                          value={it.product}
                          onChange={(e) => {
                            const found = PRODUCT_OPTIONS.find((p) => p.name === e.target.value);
                            updateItem(it.id, { product: e.target.value, price: found ? found.price : it.price });
                          }}
                          className="md:col-span-4 border rounded-lg px-2.5 py-1.5 text-sm bg-white"
                        >
                          {PRODUCT_OPTIONS.map((p) => (
                            <option key={p.name} value={p.name}>{p.name}</option>
                          ))}
                        </select>
                        <input
                          placeholder="Note..."
                          value={it.note}
                          onChange={(e) => updateItem(it.id, { note: e.target.value })}
                          className="md:col-span-3 border rounded-lg px-2.5 py-1.5 text-sm"
                        />
                        <input
                          type="number"
                          min={1}
                          value={it.qty}
                          onChange={(e) => updateItem(it.id, { qty: Number(e.target.value) })}
                          className="md:col-span-1 border rounded-lg px-2 py-1.5 text-sm text-center"
                        />
                        <input
                          type="number"
                          min={0}
                          value={it.price}
                          onChange={(e) => updateItem(it.id, { price: Number(e.target.value) })}
                          className="md:col-span-2 border rounded-lg px-2.5 py-1.5 text-sm text-right"
                        />
                        <div className="md:col-span-2 flex items-center justify-end gap-2">
                          <span className="text-sm font-medium">{rowSum.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                          <button type="button" onClick={() => removeItemRow(it.id)} className="text-rose-500 hover:text-rose-700 font-bold">
                            ×
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">รายการของแถม (F.o.c.)</label>
                    <textarea
                      rows={3}
                      placeholder="ระบุของแถมถ้ามี..."
                      value={focText}
                      onChange={(e) => setFocText(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-6 text-sm text-slate-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={hasTraining} onChange={(e) => setHasTraining(e.target.checked)} />
                      มี Training
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={hasInstall} onChange={(e) => setHasInstall(e.target.checked)} />
                      มีการติดตั้ง
                    </label>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">รวมเป็นเงิน</span>
                    <span className="font-semibold">฿{subTotal.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm gap-4">
                    <span className="text-slate-600">ส่วนลด (บาท)</span>
                    <input type="number" min={0} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="w-36 border rounded-lg px-2.5 py-1 text-right bg-white" />
                  </div>
                  <div className="flex items-center justify-between text-sm gap-4">
                    <span className="text-slate-600">ส่วนลดจ่าย (บาท)</span>
                    <input type="number" min={0} value={rebate} onChange={(e) => setRebate(Number(e.target.value))} className="w-36 border rounded-lg px-2.5 py-1 text-right bg-white" />
                  </div>
                  <input
                    placeholder="ระบุ: ส่วนลดจ่าย จ่ายให้ใคร?"
                    value={rebatePayTo}
                    onChange={(e) => setRebatePayTo(e.target.value)}
                    className="w-full border rounded-lg px-3 py-1.5 text-sm bg-white"
                  />
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                    <span className="font-bold text-blue-600">ยอดสุทธิ</span>
                    <span className="text-xl font-bold text-blue-600">
                      ฿{netTotal.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
              <button type="button" onClick={() => setOpenModal(false)} className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900">
                ยกเลิก
              </button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
                บันทึก Sale Note
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}