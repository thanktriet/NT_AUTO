import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employee = await prisma.employee.findUnique({
    where: { id },
    include: { orders: { include: { customer: true, vehicle: true }, orderBy: { createdAt: "desc" } } },
  });
  if (!employee) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(serialize(employee));
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();

  const employee = await prisma.employee.update({
    where: { id },
    data: {
      name: body.name,
      phone: body.phone,
      email: body.email,
      department: body.department,
      position: body.position,
      joinDate: body.joinDate ? new Date(body.joinDate) : undefined,
      status: body.status,
    },
  });

  return NextResponse.json(employee);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.employee.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
