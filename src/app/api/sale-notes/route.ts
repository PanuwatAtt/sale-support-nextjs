import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { demoStore } from "@/lib/mockStore";

const itemSchema = z.object({
  product_name: z.string().min(1),
  note: z.string().optional().nullable(),
  qty: z.coerce.number().int().min(0).default(0),
  unit_price: z.coerce.number().min(0).default(0),
  is_foc: z.boolean().default(false),
});

const createNoteSchema = z.object({
  ref_code: z.string().default("TCT"),
  doc_date: z.string().min(1),
  po_no: z.string().optional().nullable(),
  payment_term: z.string().default("เงินสด"),
  delivery_date: z.string().optional().nullable(),
  customer_name: z.string().min(1),
  contact_name: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  sale_person: z.string().optional().nullable(),
  discount: z.coerce.number().min(0).default(0),
  rebate_amount: z.coerce.number().min(0).default(0),
  rebate_pay_to: z.string().optional().nullable(),
  service_amount: z.coerce.number().min(0).default(0),
  easy_tech_amount: z.coerce.number().min(0).default(0),
  install_option: z.string().default("ไม่มี"),
  items: z.array(itemSchema).default([]),
});

export async function GET(req: NextRequest) {
  const month = Number(req.nextUrl.searchParams.get("month") || new Date().getMonth() + 1);
  const year = Number(req.nextUrl.searchParams.get("year") || new Date().getFullYear());

  const rows = demoStore.saleNotes
    .filter((n) => {
      const d = new Date(n.doc_date);
      return d.getMonth() + 1 === month && d.getFullYear() === year;
    })
    .sort((a, b) => b.sale_note_id - a.sale_note_id)
    .map((n) => ({
      ...n,
      net_total: n.sub_total - n.discount - n.rebate_amount - n.easy_tech_amount,
    }));

  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createNoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid sale note payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const validItems = d.items.filter((i) => i.product_name.trim().length > 0 && i.qty > 0);
    const subTotal = validItems
      .filter((i) => !i.is_foc)
      .reduce((sum, i) => sum + i.qty * i.unit_price, 0);

    const record = {
      sale_note_id: demoStore.nextNoteId++,
      ref_code: d.ref_code,
      doc_date: d.doc_date,
      po_no: d.po_no || null,
      payment_term: d.payment_term,
      delivery_date: d.delivery_date || null,
      customer_name: d.customer_name,
      contact_name: d.contact_name || null,
      phone: d.phone || null,
      sale_person: d.sale_person || null,
      sub_total: subTotal,
      discount: d.discount,
      rebate_amount: d.rebate_amount,
      rebate_pay_to: d.rebate_pay_to || null,
      service_amount: d.service_amount,
      easy_tech_amount: d.easy_tech_amount,
      install_option: d.install_option,
    };

    demoStore.saleNotes.push(record);
    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Demo insert failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  demoStore.saleNotes = demoStore.saleNotes.filter((n) => n.sale_note_id !== id);
  return NextResponse.json({ deleted: true, id });
}