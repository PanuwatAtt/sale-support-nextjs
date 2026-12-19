import { expandMultiRange } from "@/lib/serials";

export interface SaleNoteRecord {
  sale_note_id: number;
  ref_code: string;
  doc_date: string;
  po_no?: string | null;
  payment_term: string;
  delivery_date?: string | null;
  customer_name: string;
  contact_name?: string | null;
  phone?: string | null;
  sale_person?: string | null;
  sub_total: number;
  discount: number;
  rebate_amount: number;
  rebate_pay_to?: string | null;
  service_amount: number;
  easy_tech_amount: number;
  install_option: string;
}

export interface CustomerRecord {
  cid: string;
  cname: string;
  ccontact?: string | null;
  ctel?: string | null;
  lead_source?: string | null;
  sale_id?: string | null;
  cadd?: string | null;
  created_at: string;
}

export interface ProductRecord {
  product_id: number;
  product_name: string;
  product_group?: string | null;
  has_serial_number: boolean;
  is_service: boolean;
  low_stock_alert: number;
  stock_qty: number;
}

export interface SerialRecord {
  serial_id: number;
  sale_note_id: number;
  product_id?: number | null;
  serial_number: string;
  start_warranty_date: string;
  end_warranty_date: string;
  status: string;
}

interface MockStore {
  nextNoteId: number;
  nextProductId: number;
  nextSerialId: number;
  saleNotes: SaleNoteRecord[];
  customers: CustomerRecord[];
  products: ProductRecord[];
  serials: SerialRecord[];
}

declare global {
  // eslint-disable-next-line no-var
  var __saleSupportDemoStore: MockStore | undefined;
}

function createSeedStore(): MockStore {
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  return {
    nextNoteId: 4,
    nextProductId: 4,
    nextSerialId: 6,
    saleNotes: [
      {
        sale_note_id: 1,
        ref_code: "TCT",
        doc_date: `${ym}-05`,
        po_no: "PO-2026-001",
        payment_term: "เครดิต 30 วัน",
        customer_name: "บริษัท สยามเทค อินดัสทรี จำกัด",
        contact_name: "คุณสมชาย",
        phone: "081-234-5678",
        sale_person: "Sale A",
        sub_total: 125000,
        discount: 5000,
        rebate_amount: 2000,
        service_amount: 15000,
        easy_tech_amount: 0,
        install_option: "มีติดตั้ง",
      },
      {
        sale_note_id: 2,
        ref_code: "IE",
        doc_date: `${ym}-12`,
        po_no: "PO-2026-014",
        payment_term: "เงินสด",
        customer_name: "หจก. เจริญรุ่งการค้า",
        contact_name: "คุณวิภา",
        phone: "089-987-6543",
        sale_person: "Sale B",
        sub_total: 68000,
        discount: 0,
        rebate_amount: 0,
        service_amount: 4500,
        easy_tech_amount: 1000,
        install_option: "ไม่มี",
      },
      {
        sale_note_id: 3,
        ref_code: "Easy Tech",
        doc_date: `${ym}-18`,
        po_no: "PO-2026-029",
        payment_term: "เครดิต 15 วัน",
        customer_name: "โรงพยาบาลเอกชนร่วมใจ",
        contact_name: "คุณกิตติ",
        phone: "02-555-0199",
        sale_person: "Sale A",
        sub_total: 240000,
        discount: 10000,
        rebate_amount: 5000,
        service_amount: 25000,
        easy_tech_amount: 3000,
        install_option: "มีติดตั้ง",
      },
    ],
    customers: [
      {
        cid: "C0001",
        cname: "บริษัท สยามเทค อินดัสทรี จำกัด",
        ccontact: "คุณสมชาย",
        ctel: "081-234-5678",
        lead_source: "ลูกค้าเก่า",
        sale_id: "Sale A",
        cadd: "นิคมฯ บางปู สมุทรปราการ",
        created_at: new Date().toISOString(),
      },
      {
        cid: "C0002",
        cname: "หจก. เจริญรุ่งการค้า",
        ccontact: "คุณวิภา",
        ctel: "089-987-6543",
        lead_source: "Website",
        sale_id: "Sale B",
        cadd: "บางขุนเทียน กรุงเทพฯ",
        created_at: new Date().toISOString(),
      },
      {
        cid: "C0003",
        cname: "โรงพยาบาลเอกชนร่วมใจ",
        ccontact: "คุณกิตติ",
        ctel: "02-555-0199",
        lead_source: "Referral",
        sale_id: "Sale A",
        cadd: "ราษฎร์บูรณะ กรุงเทพฯ",
        created_at: new Date().toISOString(),
      },
    ],
    products: [
      {
        product_id: 1,
        product_name: "Barcode Scanner Pro X1",
        product_group: "Hardware",
        has_serial_number: true,
        is_service: false,
        low_stock_alert: 10,
        stock_qty: 42,
      },
      {
        product_id: 2,
        product_name: "Thermal Receipt Printer 80mm",
        product_group: "POS",
        has_serial_number: true,
        is_service: false,
        low_stock_alert: 15,
        stock_qty: 8,
      },
      {
        product_id: 3,
        product_name: "Onsite Setup & MA Package",
        product_group: "Service",
        has_serial_number: false,
        is_service: true,
        low_stock_alert: 0,
        stock_qty: 999,
      },
    ],
    serials: [
      {
        serial_id: 1,
        sale_note_id: 1,
        product_id: 1,
        serial_number: "SN-6300",
        start_warranty_date: `${ym}-05`,
        end_warranty_date: "2027-12-05",
        status: "InWarranty",
      },
      {
        serial_id: 2,
        sale_note_id: 1,
        product_id: 1,
        serial_number: "SN-6301",
        start_warranty_date: `${ym}-05`,
        end_warranty_date: "2027-12-05",
        status: "InWarranty",
      },
    ],
  };
}

export const demoStore: MockStore =
  global.__saleSupportDemoStore ?? createSeedStore();

if (!global.__saleSupportDemoStore) {
  global.__saleSupportDemoStore = demoStore;
}

export function generateDemoSerials(
  saleNoteId: number,
  productId: number | null | undefined,
  prefix: string,
  rangeInput: string,
  excludeInput: string | null | undefined,
  startDateStr: string,
  warrantyMonths: number
): SerialRecord[] {
  const expanded = expandMultiRange(prefix, rangeInput, excludeInput);
  const startDate = new Date(startDateStr);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + warrantyMonths);
  const startStr = startDate.toISOString().slice(0, 10);
  const endStr = endDate.toISOString().slice(0, 10);

  return expanded.map((sn) => ({
    serial_id: demoStore.nextSerialId++,
    sale_note_id: saleNoteId,
    product_id: productId ?? null,
    serial_number: sn,
    start_warranty_date: startStr,
    end_warranty_date: endStr,
    status: "InWarranty",
  }));
}