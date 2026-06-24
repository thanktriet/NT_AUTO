import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { readFile } from "fs/promises";
import path from "path";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

function formatCurrency(val: string | number | null) {
  if (!val) return "0";
  const num = typeof val === "string" ? parseInt(val) : val;
  return num.toLocaleString("vi-VN");
}

function numberToWords(num: number): string {
  // Simplified Vietnamese number to words
  if (num === 0) return "Không đồng";
  const units = ["", "nghìn", "triệu", "tỷ"];
  const digits = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];

  let result = "";
  let unitIndex = 0;

  while (num > 0) {
    const chunk = num % 1000;
    if (chunk > 0) {
      const hundreds = Math.floor(chunk / 100);
      const tens = Math.floor((chunk % 100) / 10);
      const ones = chunk % 10;
      let chunkStr = "";
      if (hundreds > 0) chunkStr += digits[hundreds] + " trăm ";
      if (tens > 0) chunkStr += (tens === 1 ? "mười" : digits[tens] + " mươi") + " ";
      if (ones > 0) chunkStr += digits[ones] + " ";
      result = chunkStr + units[unitIndex] + " " + result;
    }
    num = Math.floor(num / 1000);
    unitIndex++;
  }

  return result.trim() + " đồng";
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const templateType = body.type as string; // "contract" | "disbursement" | "handover"

  // Get order with all relations
  const order = await prisma.order.findFirst({
    where: { OR: [{ id }, { code: id }] },
    include: {
      customer: true,
      vehicle: { include: { location: true } },
      employee: true,
      promotions: { include: { promotion: true } },
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  // Find template
  const template = await prisma.template.findFirst({ where: { type: templateType } });
  if (!template) {
    return NextResponse.json({ error: `Template '${templateType}' not found` }, { status: 404 });
  }

  // Read template file
  const templatePath = path.join(process.cwd(), "public", template.fileUrl);
  let fileBuffer: Buffer;
  try {
    fileBuffer = await readFile(templatePath);
  } catch {
    return NextResponse.json({ error: "Template file not found on disk" }, { status: 404 });
  }

  // Build placeholder data
  const contractPrice = Number(order.contractPrice || 0);
  const deposit = Number(order.deposit || 0);
  const phase2 = Number(order.phase2Amount || 0);
  const disbursement = Number(order.disbursement || 0);

  const promotionText = order.promotions
    ?.map((op) => `${op.promotion.name} (${op.promotion.value})`)
    .join("; ") || "Không có";

  const data = {
    // Customer
    ten_khach: order.customer?.name || "",
    cccd: order.customer?.cccd || "",
    dia_chi: order.customer?.address || "",
    sdt: order.customer?.phone || "",
    email: order.customer?.email || "",
    // Vehicle
    hang_xe: order.vehicle?.brand || "",
    loai_xe: order.vehicle?.model || "",
    phien_ban: order.vehicle?.version || "",
    mau_ngoai: order.vehicle?.colorExterior || "",
    mau_noi: order.vehicle?.colorInterior || "",
    nam_sx: order.vehicle?.year?.toString() || "",
    so_khung: order.vehicle?.vin || "",
    so_may: order.vehicle?.engineNumber || "",
    bien_so: order.licensePlate || "",
    // Contract
    so_hop_dong: order.contractNumber || order.code,
    gia_hop_dong: formatCurrency(contractPrice),
    gia_hop_dong_chu: numberToWords(contractPrice),
    dat_coc: formatCurrency(deposit),
    dot_2: formatCurrency(phase2),
    so_tien_giai_ngan: formatCurrency(disbursement),
    chinh_sach: promotionText,
    // Dates
    ngay_ky: order.contractDate ? new Date(order.contractDate).toLocaleDateString("vi-VN") : new Date().toLocaleDateString("vi-VN"),
    ngay_giao: "",
    ngay_de_nghi: new Date().toLocaleDateString("vi-VN"),
    // Employee
    nhan_vien_giao: order.employee?.name || "",
    km_odo: "0",
    ngan_hang: "",
    // Company
    ten_cong_ty: "Công ty TNHH Ô tô NTAuto",
    dai_dien: "Nguyễn Vĩnh Thịnh",
  };

  // Generate document
  try {
    const zip = new PizZip(fileBuffer);
    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
      delimiters: { start: "{{", end: "}}" },
    });

    doc.render(data);

    const outputBuffer = doc.getZip().generate({
      type: "nodebuffer",
      compression: "DEFLATE",
    });

    // Return the file
    const fileName = `${templateType}_${order.code}_${Date.now()}.docx`;

    return new Response(new Uint8Array(outputBuffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (err) {
    console.error("Docxtemplater error:", err);
    return NextResponse.json({ error: "Failed to generate document" }, { status: 500 });
  }
}
