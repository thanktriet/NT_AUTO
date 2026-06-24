import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const sources = await prisma.vehicleSource.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(sources);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  if (!body.name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

  const source = await prisma.vehicleSource.create({ data: { name: body.name } });
  return NextResponse.json(source, { status: 201 });
}
