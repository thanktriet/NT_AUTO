import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const order = await prisma.order.findFirst({
    where: { OR: [{ id }, { code: id }] },
    include: {
      customer: true,
      vehicle: { include: { location: true } },
      employee: true,
      promotions: { include: { promotion: true } },
      payments: { orderBy: { paidAt: "desc" } },
      attachments: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(serialize(order));
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();

  const order = await prisma.order.update({
    where: { id },
    data: {
      vehicleVin: body.vehicleVin,
      employeeId: body.employeeId,
      contractNumber: body.contractNumber,
      contractDate: body.contractDate ? new Date(body.contractDate) : undefined,
      contractPrice: body.contractPrice ? BigInt(body.contractPrice) : undefined,
      deposit: body.deposit ? BigInt(body.deposit) : undefined,
      phase2Amount: body.phase2Amount ? BigInt(body.phase2Amount) : undefined,
      paymentMethod: body.paymentMethod,
      disbursement: body.disbursement ? BigInt(body.disbursement) : undefined,
      licensePlate: body.licensePlate,
      note: body.note,
      status: body.status,
    },
    include: { customer: true, vehicle: true, employee: true },
  });

  return NextResponse.json(serialize(order));
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.order.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
