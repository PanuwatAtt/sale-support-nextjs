"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";

const NAV_ITEMS = [
  { href: "/", label: "ภาพรวม (Dashboard)", icon: "📊" },
  { href: "/sale-notes", label: "Sale Note (บันทึกการขาย)", icon: "📝" },
  { href: "/serials", label: "จัดการ Serial No. & ประกัน", icon: "🔢" },
  { href: "/customers", label: "ลูกค้าใหม่ & ประวัติลูกค้า", icon: "👥" },
  { href: "/products", label: "รายการสินค้า & สต็อก", icon: "📦" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <html lang="th">
      <head>
        <title>Sale Support System (LAN v2.0)</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-slate-50 text-slate-800 antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 shrink-0 bg-[#0f172a] text-slate-300 flex flex-col">
            <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
              <div className="w-9 h-9 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                SS
              </div>
              <div>
                <div className="font-bold text-white leading-tight">Sale Support</div>
                <div className="text-[11px] text-slate-400">Intranet LAN v2.0</div>
              </div>
            </div>

            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4">
              <div className="font-semibold text-slate-700 whitespace-nowrap">
                Sale Support System (LAN v2.0)
              </div>

              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="🔍 ค้นหาด่วน: ชื่อลูกค้า / เลข PO / S/N ..."
                  className="w-full rounded-lg bg-slate-100 px-4 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right leading-tight">
                  <div className="text-sm font-semibold text-slate-800">พัชรา (Admin)</div>
                  <div className="text-[11px] text-slate-500">ฝ่ายสนับสนุนการขาย</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center border border-blue-100">
                  พ
                </div>
              </div>
            </header>

            <main className="flex-1 p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}