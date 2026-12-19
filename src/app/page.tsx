"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const LEAD_SOURCES = [
  { label: "Website", count: 16, pct: 33.3 },
  { label: "Direct Call", count: 11, pct: 22.9 },
  { label: "Direct Mail", count: 7, pct: 14.6 },
  { label: "แนะนำ (Referral)", count: 6, pct: 12.5 },
  { label: "โฆษณา (Ads)", count: 5, pct: 10.4 },
  { label: "อื่นๆ", count: 3, pct: 6.3 },
];

const RECENT_SALES = [
  { date: "2026-12-16", ref: "TCT", company: "บจก. สยามออโตเมชั่น แอนด์ ซิสเต็มส์", sale: "ดวงฤติ", amount: 485000, status: "อนุมัติแล้ว" },
  { date: "2026-12-15", ref: "IE", company: "บจก. ไทยพรีซิชั่น พาร์ทส", sale: "พัชรา", amount: 198000, status: "รอดำเนินการ" },
  { date: "2026-12-14", ref: "TCT", company: "บจก. บูรพา อุตสาหกรรม", sale: "จันทนา", amount: 320000, status: "ส่งมอบแล้ว" },
  { date: "2026-12-12", ref: "SV", company: "บจก. เมโทร โลจิสติกส์ กรุ๊ป", sale: "บริการ", amount: 85000, status: "ส่งมอบแล้ว" },
  { date: "2026-12-10", ref: "EZ", company: "บจก. อีซี่ รีเทล โซลูชั่น", sale: "Easy Tech", amount: 145000, status: "อนุมัติแล้ว" },
];

export default function DashboardPage() {
  const [month, setMonth] = useState("ธันวาคม");
  const [year, setYear] = useState("2569");
  const totalLeads = useMemo(() => LEAD_SOURCES.reduce((s, x) => s + x.count, 0), []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">ภาพรวมการขายประจำเดือน</h1>
          <p className="text-sm text-slate-500">สรุปยอดขาย ยอดหัก และแหล่งที่มาลูกค้าใหม่</p>
        </div>
        <div className="flex gap-2">
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-lg border bg-white px-3 py-2 text-sm">
            <option>ธันวาคม</option>
            <option>พฤศจิกายน</option>
          </select>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="rounded-lg border bg-white px-3 py-2 text-sm">
            <option>2569</option>
            <option>2568</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">ยอดขายรวมฝ่ายขาย</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">฿2,485,600</div>
          <div className="mt-1 text-xs text-emerald-600">+12.4% จากเดือนก่อน</div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">หักส่วนลดจ่ายรวม</div>
          <div className="mt-2 text-2xl font-bold text-rose-600">-฿84,500</div>
          <div className="mt-1 text-xs text-slate-400">คิดเป็น 3.4% ของยอดรวม</div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">ยอดฝ่ายบริการ</div>
          <div className="mt-2 text-2xl font-bold text-blue-600">฿312,000</div>
          <div className="mt-1 text-xs text-slate-400">รวม MA & ซ่อมบำรุง</div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">หักยอด Easy</div>
          <div className="mt-2 text-2xl font-bold text-amber-600">-฿195,000</div>
          <div className="mt-1 text-xs text-slate-400">บัญชีแยก Easy Tech</div>
        </div>
        <div className="rounded-xl bg-blue-600 p-4 text-white shadow-sm">
          <div className="text-xs text-blue-100">ยอดขายสุทธิฝ่ายขาย</div>
          <div className="mt-2 text-2xl font-bold">฿1,894,100</div>
          <div className="mt-1 text-xs text-blue-100">สุทธิหลังหักรายการทั้งหมด</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">สรุปยอดขายล่าสุด ({month} {year})</h2>
            <Link href="/sale-notes" className="text-sm text-blue-600 hover:underline">ดูทั้งหมด →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-slate-400">
                <tr>
                  <th className="py-2">วันที่</th>
                  <th className="py-2">REF.</th>
                  <th className="py-2">บริษัท</th>
                  <th className="py-2">พนักงานขาย</th>
                  <th className="py-2 text-right">ยอดเงิน</th>
                  <th className="py-2 text-right">สถานะ</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {RECENT_SALES.map((r) => (
                  <tr key={r.date + r.company}>
                    <td className="py-3 text-slate-500">{r.date}</td>
                    <td className="py-3 font-medium text-blue-600">{r.ref}</td>
                    <td className="py-3 text-slate-800">{r.company}</td>
                    <td className="py-3 text-slate-600">{r.sale}</td>
                    <td className="py-3 text-right font-semibold">{r.amount.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</td>
                    <td className="py-3 text-right">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-700">{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-800">แหล่งที่มาลูกค้าใหม่</h2>
          <p className="mb-4 text-xs text-slate-400">รวมทั้งหมด {totalLeads} ราย ในเดือน{month} {year}</p>
          <div className="space-y-4">
            {LEAD_SOURCES.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="font-medium text-slate-900">{item.count} ราย ({item.pct}%)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-blue-600" style={{ width: `${item.pct * 2.5}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}