import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { expandMultiRange } from "@/lib/serials";
import { demoStore, generateDemoSerials } from "@/lib/mockStore";

const bulkSchema = z.object({
  sale_note_id: z.coerce.number().int().positive(),
  product_id: z.coerce.number().int().positive().optional().nullable(),
  prefix: z.string().default(""),
  range_input: z.string().min(1),
  exclude_input: z.string().optional().nullable(),
  start_date: z.string().min(1),
  warranty_months: z.coerce.number().int().min(0).max(120).default(12),
  dry_run: z.boolean().default(false),
});

export async function GET(req: NextRequest) {
  const sn = req.nextUrl.searchParams.get("sn")?.trim().toLowerCase() || "";
  const rows = sn
    ? demoStore.serials.filter((s) => s.serial_number.toLowerCase().includes(sn))
    : demoStore.serials;

  return NextResponse.json([...rows].reverse().slice(0, 50));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = bulkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid serial payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const expanded = expandMultiRange(d.prefix, d.range_input, d.exclude_input);
    if (expanded.length === 0) {
      return NextResponse.json({ error: "No valid serial numbers generated" }, { status: 400 });
    }

    if (d.dry_run) {
      return NextResponse.json({
        dry_run: true,
        count: expanded.length,
        preview: expanded.slice(0, 10),
      });
    }

    const created = generateDemoSerials(
      d.sale_note_id,
      d.product_id,
      d.prefix,
      d.range_input,
      d.exclude_input,
      d.start_date,
      d.warranty_months
    );

    demoStore.serials.push(...created);
    return NextResponse.json(
      { inserted: created.length, preview: created.slice(0, 5).map((x) => x.serial_number) },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Demo bulk insert failed" },
      { status: 500 }
    );
  }
}