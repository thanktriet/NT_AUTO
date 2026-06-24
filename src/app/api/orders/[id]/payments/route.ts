import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const payments = await prisma.payment.findMany({
    where: { orderId: id },
    orderBy: { paidAt: "desc" },
  });

  return NextResponse.json(serialize(payments));
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();

  const payment = await prisma.payment.create({
    data: {
      orderId: id,
      amount: BigInt(body.amount),
      method: body.method || "Chuyển khoản",
      description: body.description || null,
      paidAt: body.paidAt ? new Date(body.paidAt) : new Date(),
    },
  });

  return NextResponse.json(serialize(payment), { status: 201 });
}
