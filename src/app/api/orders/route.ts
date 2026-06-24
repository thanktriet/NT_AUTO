import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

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
      { code: { contains: search, mode: "insensitive" } },
      { customer: { name: { contains: search, mode: "insensitive" } } },
      { vehicleVin: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status && status !== "all") {
    where.status = status;
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        customer: true,
        vehicle: true,
        employee: true,
        promotions: { include: { promotion: true } },
        payments: { orderBy: { paidAt: "desc" } },
      },
    }),
    prisma.order.count({ where }),
  ]);

  return NextResponse.json(serialize({ data: orders, total, page, limit }));
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const last = await prisma.order.findFirst({ orderBy: { code: "desc" } });
  const nextNum = last ? parseInt(last.code.replace("DH", "")) + 1 : 1;
  const code = `DH${String(nextNum).padStart(3, "0")}`;

  const order = await prisma.order.create({
    data: {
      code,
      customerId: body.customerId,
      vehicleVin: body.vehicleVin || null,
      employeeId: body.employeeId || null,
      contractPrice: body.contractPrice ? BigInt(body.contractPrice) : null,
      deposit: body.deposit ? BigInt(body.deposit) : null,
      phase2Amount: body.phase2Amount ? BigInt(body.phase2Amount) : null,
      paymentMethod: body.paymentMethod || "Trả thẳng",
      disbursement: body.disbursement ? BigInt(body.disbursement) : null,
      note: body.note || null,
      promotions: body.promotionIds?.length
        ? { create: body.promotionIds.map((pid: string) => ({ promotionId: pid })) }
        : undefined,
    },
    include: { customer: true, vehicle: true, employee: true },
  });

  // Serialize BigInt
  return NextResponse.json(JSON.parse(JSON.stringify(order, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  )), { status: 201 });
}
