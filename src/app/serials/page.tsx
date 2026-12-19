"use client";

import { useMemo, useState } from "react";

interface WarrantyRecord {
  serialNumber: string;
  product: string;
  customer: string;
  soldDate: string;
  expireDate: string;
  status: "ใช้งานได้" | "ใกล้หมดประกัน" | "หมดประกัน";
}

const WARRANTY_MOCK: WarrantyRecord[] = [
  {
    serialNumber: "TCT-2569-01001",
    product: "Scanner Pro X-500 (2D)",
    customer: "บจก. สยามออโตเมชั่น แอนด์ ซิสเต็มส์",
    soldDate: "16 ธ.ค. 2569",
    expireDate: "16 ธ.ค. 2570",
    status: "ใช้งานได้",
  },
  {
    serialNumber: "TCT-2568-00412",
    product: "Thermal Label Printer TP-80",
    customer: "บจก. บูรพา อุตสาหกรรม",
    soldDate: "05 ม.ค. 2569",
    expireDate: "05 ม.ค. 2570",
    status: "ใกล้หมดประกัน",
  },
  {
    serialNumber: "TCT-2566-00089",
    product: "SmartStock LAN License (5 User)",
    customer: "บจก. ไทยพรีซิชั่น พาร์ทส",
    soldDate: "10 ก.พ. 2567",
    expireDate: "10 ก.พ. 2568",
    status: "หมดประกัน",
  },
];

function badgeStyle(status: WarrantyRecord["status"]) {
  if (status === "ใช้งานได้") return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "ใกล้หมดประกัน") return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-rose-50 text-rose-700 border-rose-200";
}

export default function SerialsPage() {
  const [activeTab, setActiveTab] = useState<"builder" | "lookup">("builder");

  // Builder state
  const [prefix, setPrefix] = useState("TCT-2569-");
  const [startNum, setStartNum] = useState(1001);
  const [endNum, setEndNum] = useState(1250);
  const [paddingDigits, setPaddingDigits] = useState(5);
  const [excludeText, setExcludeText] = useState("1005, 1012, 1050");
  const [generatedList, setGeneratedList] = useState<string[]>([]);
  const [skippedCount, setSkippedCount] = useState(0);
  const [copied, setCopied] = useState(false);

  // Lookup state
  const [querySn, setQuerySn] = useState("TCT-2568-00412");
  const [lookupResult, setLookupResult] = useState<WarrantyRecord | null>(WARRANTY_MOCK[1]);
  const [notFound, setNotFound] = useState(false);

  const previewList = useMemo(() => generatedList.slice(0, 200), [generatedList]);

  function handleGenerate() {
    const start = Number(startNum);
    const end = Number(endNum);
    const pad = Math.max(1, Math.min(10, Number(paddingDigits) || 1));

    if (!Number.isInteger(start) || !Number.isInteger(end) || end < start) {
      setGeneratedList([]);
      setSkippedCount(0);
      return;
    }

    const excludes = new Set<number>();
    for (const part of excludeText.split(",")) {
      const n = Number(part.trim());
      if (Number.isInteger(n)) excludes.add(n);
    }

    const list: string[] = [];
    let skipped = 0;
    const maxItems = 20000;

    for (let n = start; n <= end && list.length < maxItems; n++) {
      if (excludes.has(n)) {
        skipped++;
        continue;
      }
      list.push(`${prefix}${String(n).padStart(pad, "0")}`);
    }

    setGeneratedList(list);
    setSkippedCount(skipped);
    setCopied(false);
  }

  async function handleCopyPreview() {
    if (previewList.length === 0) return;
    await navigator.clipboard.writeText(previewList.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleLookup(snToSearch = querySn) {
    const trimmed = snToSearch.trim().toLowerCase();
    setQuerySn(snToSearch.trim());
    const found = WARRANTY_MOCK.find((r) => r.serialNumber.toLowerCase() === trimmed);
    if (found) {
      setLookupResult(found);
      setNotFound(false);
    } else {
      setLookupResult(null);
      setNotFound(true);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">จัดการ Serial No. & เช็กประกัน</h1>
        <p className="text-sm text-slate-500">
          สร้างหมายเลข S/N จำนวนมากแบบ Multi-Range และค้นหาสถานะประกันสินค้า
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("builder")}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition ${
            activeTab === "builder"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Multi-Range S/N Builder
        </button>
        <button
          onClick={() => setActiveTab("lookup")}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition ${
            activeTab === "lookup"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          ค้นหาเช็กประกัน (Warranty Lookup)
        </button>
      </div>

      {activeTab === "builder" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 h-fit">
            <h2 className="font-semibold text-slate-800">กำหนดช่วง Serial No. (รองรับ 10,000+ ชิ้น)</h2>

            <div>
              <label className="block text-xs text-slate-500 mb-1">Prefix (คำนำหน้า)</label>
              <input
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Start Number</label>
                <input
                  type="number"
                  value={startNum}
                  onChange={(e) => setStartNum(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">End Number</label>
                <input
                  type="number"
                  value={endNum}
                  onChange={(e) => setEndNum(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-500 mb-1">Padding Digits (จำนวนหลักตัวเลข)</label>
              <input
                type="number"
                min={1}
                max={10}
                value={paddingDigits}
                onChange={(e) => setPaddingDigits(Number(e.target.value))}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-500 mb-1">
                Exclude List (เลขที่ต้องการข้าม คั่นด้วยจุลภาค)
              </label>
              <textarea
                rows={3}
                value={excludeText}
                onChange={(e) => setExcludeText(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              สร้างและคำนวณ
            </button>
          </div>

          {/* Preview */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold text-slate-800">ผลลัพธ์และตัวอย่างรายการ S/N</h2>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">
                  พร้อมใช้งาน: {generatedList.length} ชิ้น
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-medium">
                  ข้าม: {skippedCount} ชิ้น
                </span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-3 min-h-[340px] max-h-[420px] overflow-y-auto bg-slate-50/40">
              {previewList.length === 0 ? (
                <div className="h-[310px] flex items-center justify-center text-sm text-slate-400">
                  กดปุ่ม “สร้างและคำนวณ” เพื่อดูตัวอย่างรายการ S/N
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {previewList.map((sn) => (
                    <div
                      key={sn}
                      className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-center font-mono text-slate-700"
                    >
                      {sn}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>* เพื่อความเร็วในการแสดงผลบน Browser จะแสดงตัวอย่างสูงสุด 200 รายการแรก</span>
              <button
                type="button"
                onClick={handleCopyPreview}
                className="text-blue-600 font-medium hover:underline"
              >
                {copied ? "คัดลอกแล้ว ✓" : "คัดลอกตัวอย่าง"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <label className="block text-sm font-medium text-slate-800">
              กรอกหมายเลข Serial No. เพื่อเช็กสถานะประกัน
            </label>
            <div className="flex gap-2">
              <input
                value={querySn}
                onChange={(e) => setQuerySn(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLookup()}
                placeholder="เช่น TCT-2568-00412"
                className="flex-1 border rounded-lg px-3.5 py-2 text-sm font-mono"
              />
              <button
                type="button"
                onClick={() => handleLookup()}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                ค้นหา
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>ตัวอย่างทดสอบ:</span>
              {WARRANTY_MOCK.map((r) => (
                <button
                  key={r.serialNumber}
                  type="button"
                  onClick={() => handleLookup(r.serialNumber)}
                  className="text-blue-600 hover:underline font-mono"
                >
                  {r.serialNumber}
                </button>
              ))}
            </div>
          </div>

          {lookupResult && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400">Serial Number</div>
                  <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">
                    {lookupResult.serialNumber}
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${badgeStyle(
                    lookupResult.status
                  )}`}
                >
                  {lookupResult.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2 border-t border-slate-100">
                <div>
                  <div className="text-xs text-slate-400">สินค้า</div>
                  <div className="font-medium text-slate-800">{lookupResult.product}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">ลูกค้า</div>
                  <div className="font-medium text-slate-800">{lookupResult.customer}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">วันที่ขาย</div>
                  <div className="text-slate-700">{lookupResult.soldDate}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">วันหมดประกัน</div>
                  <div className="text-slate-700">{lookupResult.expireDate}</div>
                </div>
              </div>
            </div>
          )}

          {notFound && (
            <div className="bg-white rounded-xl border border-rose-200 p-5 text-sm text-rose-600">
              ไม่พบข้อมูล Serial Number “{querySn}” ในข้อมูลตัวอย่าง
            </div>
          )}
        </div>
      )}
    </div>
  );
}