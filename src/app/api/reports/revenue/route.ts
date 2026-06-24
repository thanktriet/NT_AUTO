import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const year = parseInt(searchParams.get("year") || new Date().getFullYear().toString());

  // Monthly revenue from payments
  const payments = await prisma.payment.findMany({
    where: {
      paidAt: {
        gte: new Date(`${year}-01-01`),
        lt: new Date(`${year + 1}-01-01`),
      },
    },
    select: { amount: true, paidAt: true },
  });

  // Group by month
  const monthlyRevenue = Array.from({ length: 12 }, (_, i) => ({
    month: `T${i + 1}`,
    revenue: 0,
  }));

  payments.forEach((p) => {
    const month = new Date(p.paidAt).getMonth();
    monthlyRevenue[month].revenue += Number(p.amount);
  });

  // Total stats
  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount), 0);
  const totalOrders = await prisma.order.count({
    where: { createdAt: { gte: new Date(`${year}-01-01`), lt: new Date(`${year + 1}-01-01`) } },
  });

  // Top deals
  const topDeals = await prisma.order.findMany({
    where: { createdAt: { gte: new Date(`${year}-01-01`), lt: new Date(`${year + 1}-01-01`) } },
    orderBy: { contractPrice: "desc" },
    take: 5,
    include: { customer: true, vehicle: true, employee: true },
  });

  return NextResponse.json(serialize({
    year,
    totalRevenue,
    totalOrders,
    monthlyRevenue,
    topDeals,
  }));
}
