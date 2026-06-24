import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = await prisma.template.findUnique({ where: { id } });
  if (!template) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(template);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const name = formData.get("name") as string | null;
  const type = formData.get("type") as string | null;

  const existing = await prisma.template.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updateData: any = {};
  if (name) updateData.name = name;
  if (type) updateData.type = type;

  if (file) {
    // Delete old file
    try {
      const oldPath = path.join(process.cwd(), "public", existing.fileUrl);
      await unlink(oldPath);
    } catch {}

    // Save new file
    const uploadDir = path.join(process.cwd(), "public", "templates");
    await mkdir(uploadDir, { recursive: true });

    const fileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = path.join(uploadDir, fileName);
    const bytes = await file.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    const fileSize = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    updateData.fileName = file.name;
    updateData.fileUrl = `/templates/${fileName}`;
    updateData.fileSize = fileSize;
  }

  const template = await prisma.template.update({ where: { id }, data: updateData });
  return NextResponse.json(template);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const template = await prisma.template.findUnique({ where: { id } });
  if (!template) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Delete file
  try {
    const filePath = path.join(process.cwd(), "public", template.fileUrl);
    await unlink(filePath);
  } catch {}

  await prisma.template.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
