"use client";

import { useMemo, useState } from "react";

interface LeadCustomer {
  id: number;
  ref: "OT" | "LN" | "IE";
  company: string;
  contact: string;
  interest: string;
  source: string;
  assignedTo: string;
  phone: string;
  email: string;
}

const INITIAL_LEADS: LeadCustomer[] = [
  {
    id: 1,
    ref: "OT",
    company: "บจก. เอ็นพี เอนจิเนียริ่ง",
    contact: "คุณนพดล เกียรติสกุล",
    interest: "เครื่องอ่านบาร์โค้ด 2D",
    source: "Website",
    assignedTo: "ดวงฤติ",
    phone: "02-334-1200",
    email: "noppadol@npeng.co.th",
  },
  {
    id: 2,
    ref: "LN",
    company: "หจก. พีเค อินเตอร์เทรด",
    contact: "คุณพิมพ์ใจ ดีเลิศ",
    interest: "โปรแกรมคลังสินค้า",
    source: "Direct Call",
    assignedTo: "จันทนา",
    phone: "089-221-4431",
    email: "pimjai@pkinter.com",
  },
  {
    id: 3,
    ref: "IE",
    company: "บจก. โกลบอล ฟู้ดส์ โปรเซสซิ่ง",
    contact: "คุณสุริยา มั่นคง",
    interest: "สติกเกอร์ & เครื่องพิมพ์ฉลาก",
    source: "แนะนำ",
    assignedTo: "พัชรา",
    phone: "034-882-910",
    email: "suriya@globalfoods.co.th",
  },
  {
    id: 4,
    ref: "OT",
    company: "บจก. ฟิวเจอร์ เทค ดีไวซ์",
    contact: "คุณอภิวัฒน์ จันทร์เพ็ญ",
    interest: "สัญญา MA รายปี",
    source: "Direct Mail",
    assignedTo: "บริการ",
    phone: "02-661-7780",
    email: "apiwat@futuretech.co.th",
  },
];

function refBadgeClass(ref: LeadCustomer["ref"]) {
  if (ref === "OT") return "bg-indigo-50 text-indigo-600";
  if (ref === "LN") return "bg-purple-50 text-purple-600";
  return "bg-emerald-50 text-emerald-700";
}

function mapRefFromAssignee(assignee: string): LeadCustomer["ref"] {
  if (assignee === "จันทนา") return "LN";
  if (assignee === "พัชรา") return "IE";
  return "OT";
}

export default function CustomersPage() {
  const [leads, setLeads] = useState<LeadCustomer[]>(INITIAL_LEADS);
  const [search, setSearch] = useState("");

  // Form states
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [interest, setInterest] = useState("");
  const [source, setSource] = useState("Website");
  const [assignedTo, setAssignedTo] = useState("ดวงฤติ");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (item) =>
        item.company.toLowerCase().includes(q) ||
        item.contact.toLowerCase().includes(q) ||
        item.interest.toLowerCase().includes(q) ||
        item.assignedTo.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q)
    );
  }, [leads, search]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!company.trim() || !contact.trim()) return;

    const newLead: LeadCustomer = {
      id: leads.length + 1,
      ref: mapRefFromAssignee(assignedTo),
      company: company.trim(),
      contact: contact.trim(),
      interest: interest.trim() || "-",
      source,
      assignedTo,
      phone: phone.trim() || "-",
      email: email.trim() || "-",
    };

    setLeads((prev) => [newLead, ...prev]);
    setCompany("");
    setContact("");
    setInterest("");
    setPhone("");
    setEmail("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">ลูกค้าใหม่ (Leads) & ประวัติลูกค้า</h1>
        <p className="text-sm text-slate-500">
          บันทึกข้อมูลลูกค้าใหม่ โอนงานให้พนักงานขาย และค้นหาประวัติลูกค้า
        </p>
      </div>

      {/* Add Lead Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <h2 className="font-semibold text-slate-800">+ เพิ่มลูกค้าใหม่ (Lead)</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">ชื่อบริษัท *</label>
            <input
              placeholder="บริษัท..."
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">ผู้ติดต่อ *</label>
            <input
              placeholder="คุณ..."
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">สินค้าที่สนใจ</label>
            <input
              placeholder="เช่น เครื่องสแกน, ซอฟต์แวร์"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">ลูกค้าจาก</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option>Website</option>
              <option>Direct Call</option>
              <option>Direct Mail</option>
              <option>แนะนำ</option>
              <option>โฆษณา</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-500 mb-1">โอนงานให้พนักงาน</label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option>ดวงฤติ</option>
              <option>จันทนา</option>
              <option>พัชรา</option>
              <option>บริการ</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-500 mb-1">เบอร์โทร</label>
            <input
              placeholder="02-xxx-xxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-500 mb-1">Email</label>
            <input
              placeholder="name@company.co.th"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              บันทึกลูกค้าใหม่
            </button>
          </div>
        </div>
      </form>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-800">รายชื่อลูกค้าใหม่รายเดือน (ธันวาคม 2569)</h2>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาประวัติลูกค้า / บริษัท..."
            className="border rounded-lg px-3.5 py-1.5 text-sm w-full sm:w-72"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">REF.</th>
                <th className="px-4 py-3">ชื่อบริษัท</th>
                <th className="px-4 py-3">ผู้ติดต่อ</th>
                <th className="px-4 py-3">สินค้าที่สนใจ</th>
                <th className="px-4 py-3">ลูกค้าจาก</th>
                <th className="px-4 py-3">โอนงานให้</th>
                <th className="px-4 py-3">เบอร์โทร / EMAIL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${refBadgeClass(row.ref)}`}>
                      {row.ref}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">{row.company}</td>
                  <td className="px-4 py-3 text-slate-600">{row.contact}</td>
                  <td className="px-4 py-3 text-slate-600">{row.interest}</td>
                  <td className="px-4 py-3 text-slate-600">{row.source}</td>
                  <td className="px-4 py-3 text-slate-700">{row.assignedTo}</td>
                  <td className="px-4 py-3 leading-tight">
                    <div className="text-slate-800">{row.phone}</div>
                    <div className="text-xs text-slate-400">{row.email}</div>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-slate-400">
                    ไม่พบข้อมูลลูกค้าที่ค้นหา
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 bg-slate-50/60 border-t border-slate-200 text-right text-xs text-slate-500">
          สรุปจำนวนรวมทั้งหมด: <span className="font-semibold text-slate-800">{filteredLeads.length} ราย</span>
        </div>
      </div>
    </div>
  );
}