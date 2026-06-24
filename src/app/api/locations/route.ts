import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const locations = await prisma.location.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { vehicles: true } } },
  });
  return NextResponse.json(locations);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const location = await prisma.location.create({
    data: {
      name: body.name,
      type: body.type,
      capacity: body.capacity || 0,
      address: body.address || null,
      active: body.active ?? true,
    },
  });

  return NextResponse.json(location, { status: 201 });
}
