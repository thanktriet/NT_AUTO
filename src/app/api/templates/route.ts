import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const templates = await prisma.template.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(templates);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const template = await prisma.template.create({
    data: {
      name: body.name,
      type: body.type,
      fileName: body.fileName,
      fileUrl: body.fileUrl,
      fileSize: body.fileSize || null,
      placeholders: body.placeholders || [],
    },
  });

  return NextResponse.json(template, { status: 201 });
}
