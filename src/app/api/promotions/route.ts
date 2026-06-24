import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const promotions = await prisma.promotion.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(promotions);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const last = await prisma.promotion.findFirst({ orderBy: { code: "desc" } });
  const nextNum = last ? parseInt(last.code.replace("KM", "")) + 1 : 1;
  const code = `KM${String(nextNum).padStart(3, "0")}`;

  const promotion = await prisma.promotion.create({
    data: {
      code,
      name: body.name,
      type: body.type,
      value: body.value,
      description: body.description || null,
      vehicles: body.vehicles || null,
      startDate: body.startDate ? new Date(body.startDate) : null,
      endDate: body.endDate ? new Date(body.endDate) : null,
      active: body.active ?? true,
    },
  });

  return NextResponse.json(promotion, { status: 201 });
}
