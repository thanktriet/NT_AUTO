import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET() {
  const payments = await prisma.payment.findMany({
    orderBy: { paidAt: "desc" },
    take: 50,
    include: {
      order: { include: { customer: true, vehicle: true } },
    },
  });

  return NextResponse.json(serialize(payments));
}
