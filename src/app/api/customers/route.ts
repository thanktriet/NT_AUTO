import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { phone: { contains: search } },
      { code: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status && status !== "all") {
    where.status = status;
  }

  const [customers, total] = await Promise.all([
    prisma.customer.findMany({ where, skip, take: limit, orderBy: { createdAt: "desc" } }),
    prisma.customer.count({ where }),
  ]);

  return NextResponse.json({ data: customers, total, page, limit });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Generate next code
  const last = await prisma.customer.findFirst({ orderBy: { code: "desc" } });
  const nextNum = last ? parseInt(last.code.replace("KH", "")) + 1 : 1;
  const code = `KH${String(nextNum).padStart(3, "0")}`;

  const customer = await prisma.customer.create({
    data: {
      code,
      name: body.name,
      phone: body.phone,
      email: body.email || null,
      cccd: body.cccd || null,
      address: body.address || null,
      dob: body.dob ? new Date(body.dob) : null,
      gender: body.gender || null,
      company: body.company || null,
      source: body.source || null,
    },
  });

  return NextResponse.json(customer, { status: 201 });
}
