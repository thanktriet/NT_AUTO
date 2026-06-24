import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const name = formData.get("name") as string;
  const type = formData.get("type") as string;

  if (!file || !name || !type) {
    return NextResponse.json({ error: "Missing name, type, or file" }, { status: 400 });
  }

  // Save file
  const uploadDir = path.join(process.cwd(), "public", "templates");
  await mkdir(uploadDir, { recursive: true });

  const fileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = path.join(uploadDir, fileName);
  const bytes = await file.arrayBuffer();
  await writeFile(filePath, Buffer.from(bytes));

  const fileSize = file.size > 1024 * 1024
    ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.round(file.size / 1024)} KB`;

  // Detect placeholders from file name convention
  const defaultPlaceholders: Record<string, string[]> = {
    contract: ["{{ten_khach}}", "{{cccd}}", "{{dia_chi}}", "{{sdt}}", "{{hang_xe}}", "{{loai_xe}}", "{{phien_ban}}", "{{mau_ngoai}}", "{{so_khung}}", "{{so_may}}", "{{gia_hop_dong}}", "{{dat_coc}}", "{{chinh_sach}}", "{{ngay_ky}}"],
    disbursement: ["{{ten_khach}}", "{{cccd}}", "{{so_hop_dong}}", "{{hang_xe}}", "{{loai_xe}}", "{{so_khung}}", "{{so_tien_giai_ngan}}", "{{ngan_hang}}", "{{ngay_de_nghi}}"],
    handover: ["{{ten_khach}}", "{{cccd}}", "{{hang_xe}}", "{{loai_xe}}", "{{phien_ban}}", "{{mau_ngoai}}", "{{so_khung}}", "{{so_may}}", "{{bien_so}}", "{{km_odo}}", "{{ngay_giao}}", "{{nhan_vien_giao}}"],
  };

  const template = await prisma.template.create({
    data: {
      name,
      type,
      fileName: file.name,
      fileUrl: `/templates/${fileName}`,
      fileSize,
      placeholders: defaultPlaceholders[type] || [],
    },
  });

  return NextResponse.json(template, { status: 201 });
}
