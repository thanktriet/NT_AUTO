import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const attachments = await prisma.attachment.findMany({
    where: { orderId: id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(attachments);
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }

  // Ensure upload directory exists
  const uploadDir = path.join(process.cwd(), "public", "uploads", id);
  await mkdir(uploadDir, { recursive: true });

  // Generate unique filename
  const ext = path.extname(file.name);
  const baseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `${baseName}_${Date.now()}${ext}`;
  const filePath = path.join(uploadDir, fileName);

  // Write file
  const bytes = await file.arrayBuffer();
  await writeFile(filePath, Buffer.from(bytes));

  // Determine file type
  const mimeType = file.type || "";
  let fileType = "doc";
  if (mimeType.startsWith("image/")) fileType = "image";
  else if (mimeType === "application/pdf") fileType = "pdf";

  // Format file size
  const sizeBytes = file.size;
  const fileSize = sizeBytes > 1024 * 1024
    ? `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.round(sizeBytes / 1024)} KB`;

  // Save to database
  const attachment = await prisma.attachment.create({
    data: {
      orderId: id,
      fileName: file.name,
      fileUrl: `/uploads/${id}/${fileName}`,
      fileSize,
      fileType,
    },
  });

  return NextResponse.json(attachment, { status: 201 });
}
