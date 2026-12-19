import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { demoStore } from "@/lib/mockStore";

const createProductSchema = z.object({
  product_name: z.string().min(1).max(250),
  product_group: z.string().max(100).optional().nullable(),
  has_serial_number: z.boolean().default(false),
  is_service: z.boolean().default(false),
  low_stock_alert: z.coerce.number().int().min(0).default(0),
  stock_qty: z.coerce.number().int().min(0).default(0),
});

export async function GET() {
  const rows = [...demoStore.products].sort((a, b) =>
    (a.product_group || "").localeCompare(b.product_group || "") ||
    a.product_name.localeCompare(b.product_name)
  );
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const record = {
      product_id: demoStore.nextProductId++,
      product_name: d.product_name,
      product_group: d.product_group ?? null,
      has_serial_number: d.has_serial_number,
      is_service: d.is_service,
      low_stock_alert: d.low_stock_alert,
      stock_qty: d.stock_qty,
    };

    demoStore.products.push(record);
    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Demo insert failed" },
      { status: 500 }
    );
  }
}