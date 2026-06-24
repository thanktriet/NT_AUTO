import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const department = searchParams.get("department") || "";

  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { code: { contains: search, mode: "insensitive" } },
    ];
  }
  if (department && department !== "all") where.department = department;

  const employees = await prisma.employee.findMany({ where, orderBy: { code: "asc" } });
  return NextResponse.json(employees);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const last = await prisma.employee.findFirst({ orderBy: { code: "desc" } });
  const nextNum = last ? parseInt(last.code.replace("NV", "")) + 1 : 1;
  const code = `NV${String(nextNum).padStart(3, "0")}`;

  const employee = await prisma.employee.create({
    data: {
      code,
      name: body.name,
      phone: body.phone || null,
      email: body.email || null,
      department: body.department || null,
      position: body.position || null,
      joinDate: body.joinDate ? new Date(body.joinDate) : null,
    },
  });

  return NextResponse.json(employee, { status: 201 });
}
