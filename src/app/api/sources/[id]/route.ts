import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();

  const source = await prisma.vehicleSource.update({
    where: { id },
    data: { name: body.name },
  });
  return NextResponse.json(source);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.vehicleSource.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
