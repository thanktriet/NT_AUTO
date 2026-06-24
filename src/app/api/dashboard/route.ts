import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET() {
  const [
    totalVehicles,
    availableVehicles,
    totalOrders,
    totalCustomers,
    ordersByStatus,
    recentOrders,
    topEmployees,
  ] = await Promise.all([
    prisma.vehicle.count(),
    prisma.vehicle.count({ where: { status: "Có sẵn" } }),
    prisma.order.count(),
    prisma.customer.count(),
    prisma.order.groupBy({ by: ["status"], _count: true }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { customer: true, vehicle: true, employee: true },
    }),
    prisma.employee.findMany({
      where: { department: "Kinh doanh" },
      include: { _count: { select: { orders: true } } },
      orderBy: { orders: { _count: "desc" } },
      take: 5,
    }),
  ]);

  // Calculate total revenue from payments
  const totalRevenue = await prisma.payment.aggregate({ _sum: { amount: true } });

  return NextResponse.json(serialize({
    stats: {
      totalVehicles,
      availableVehicles,
      totalOrders,
      totalCustomers,
      totalRevenue: totalRevenue._sum.amount || 0,
    },
    ordersByStatus,
    recentOrders,
    topEmployees,
  }));
}
