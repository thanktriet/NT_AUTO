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
  const brand = searchParams.get("brand") || "";

  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { vin: { contains: search, mode: "insensitive" } },
      { brand: { contains: search, mode: "insensitive" } },
      { model: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status && status !== "all") where.status = status;
  if (brand) where.brand = brand;

  const vehicles = await prisma.vehicle.findMany({
    where,
    include: { location: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(serialize(vehicles));
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const vehicle = await prisma.vehicle.create({
    data: {
      vin: body.vin,
      brand: body.brand,
      model: body.model,
      version: body.version || null,
      colorExterior: body.colorExterior,
      colorInterior: body.colorInterior || null,
      year: body.year,
      engineNumber: body.engineNumber || null,
      fuel: body.fuel || null,
      km: body.km || 0,
      priceImport: body.priceImport ? BigInt(body.priceImport) : null,
      priceList: body.priceList ? BigInt(body.priceList) : null,
      importSource: body.importSource || null,
      importDate: body.importDate ? new Date(body.importDate) : null,
      locationId: body.locationId || null,
    },
  });

  return NextResponse.json(serialize(vehicle), { status: 201 });
}
