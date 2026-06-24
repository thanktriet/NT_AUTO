import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET() {
  // Orders this month
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [ordersThisMonth, ordersLastMonth] = await Promise.all([
    prisma.order.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.order.count({ where: { createdAt: { gte: startOfLastMonth, lt: startOfMonth } } }),
  ]);

  // Revenue this month
  const paymentsThisMonth = await prisma.payment.aggregate({
    where: { paidAt: { gte: startOfMonth } },
    _sum: { amount: true },
  });
  const paymentsLastMonth = await prisma.payment.aggregate({
    where: { paidAt: { gte: startOfLastMonth, lt: startOfMonth } },
    _sum: { amount: true },
  });

  const revenueThisMonth = Number(paymentsThisMonth._sum.amount || 0);
  const revenueLastMonth = Number(paymentsLastMonth._sum.amount || 0);

  // Vehicles sold this month
  const vehiclesSold = await prisma.order.count({
    where: { status: "Đã giao", updatedAt: { gte: startOfMonth } },
  });
  const vehiclesSoldLast = await prisma.order.count({
    where: { status: "Đã giao", updatedAt: { gte: startOfLastMonth, lt: startOfMonth } },
  });

  // New customers
  const newCustomers = await prisma.customer.count({ where: { createdAt: { gte: startOfMonth } } });
  const newCustomersLast = await prisma.customer.count({ where: { createdAt: { gte: startOfLastMonth, lt: startOfMonth } } });

  // Top employees by orders
  const topEmployees = await prisma.employee.findMany({
    where: { department: "Kinh doanh", status: "Đang làm" },
    include: {
      orders: {
        where: { createdAt: { gte: startOfMonth } },
        select: { id: true, contractPrice: true },
      },
    },
  });

  const employeeStats = topEmployees
    .map((emp) => ({
      id: emp.id,
      name: emp.name,
      code: emp.code,
      ordersCount: emp.orders.length,
      revenue: emp.orders.reduce((sum, o) => sum + Number(o.contractPrice || 0), 0),
    }))
    .sort((a, b) => b.ordersCount - a.ordersCount)
    .slice(0, 5);

  // Orders by status
  const ordersByStatus = await prisma.order.groupBy({
    by: ["status"],
    _count: true,
  });

  return NextResponse.json(serialize({
    kpi: {
      revenue: { current: revenueThisMonth, previous: revenueLastMonth },
      orders: { current: ordersThisMonth, previous: ordersLastMonth },
      vehiclesSold: { current: vehiclesSold, previous: vehiclesSoldLast },
      newCustomers: { current: newCustomers, previous: newCustomersLast },
    },
    topEmployees: employeeStats,
    ordersByStatus,
  }));
}
