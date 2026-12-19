import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { demoStore } from "@/lib/mockStore";

const createCustomerSchema = z.object({
  cid: z.string().max(30).optional(),
  cname: z.string().min(1).max(250),
  ccontact: z.string().max(150).optional().nullable(),
  ctel: z.string().max(100).optional().nullable(),
  lead_source: z.string().max(50).optional().nullable(),
  sale_id: z.string().max(50).optional().nullable(),
  cadd: z.string().max(500).optional().nullable(),
});

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";
  const rows = q
    ? demoStore.customers.filter(
        (c) =>
          c.cname.toLowerCase().includes(q) ||
          c.cid.toLowerCase().includes(q) ||
          (c.ccontact || "").toLowerCase().includes(q) ||
          (c.ctel || "").toLowerCase().includes(q)
      )
    : demoStore.customers;

  return NextResponse.json([...rows].reverse().slice(0, 100));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createCustomerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid customer payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const cid =
      d.cid && d.cid.trim().length > 0
        ? d.cid.trim()
        : `C${Date.now().toString().slice(-6)}`;

    const record = {
      cid,
      cname: d.cname,
      ccontact: d.ccontact ?? null,
      ctel: d.ctel ?? null,
      lead_source: d.lead_source ?? null,
      sale_id: d.sale_id ?? null,
      cadd: d.cadd ?? null,
      created_at: new Date().toISOString(),
    };

    demoStore.customers.push(record);
    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Demo insert failed" },
      { status: 500 }
    );
  }
}