import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function serialize(obj: unknown) {
  return JSON.parse(JSON.stringify(obj, (_key, value) =>
    typeof value === "bigint" ? value.toString() : value
  ));
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ vin: string }> }) {
  const { vin } = await params;
  const vehicle = await prisma.vehicle.findUnique({
    where: { vin },
    include: { location: true, order: { include: { customer: true } } },
  });

  if (!vehicle) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(serialize(vehicle));
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ vin: string }> }) {
  const { vin } = await params;
  const body = await request.json();

  const vehicle = await prisma.vehicle.update({
    where: { vin },
    data: {
      brand: body.brand,
      model: body.model,
      version: body.version,
      colorExterior: body.colorExterior,
      colorInterior: body.colorInterior,
      year: body.year,
      engineNumber: body.engineNumber,
      fuel: body.fuel,
      km: body.km,
      priceImport: body.priceImport ? BigInt(body.priceImport) : undefined,
      priceList: body.priceList ? BigInt(body.priceList) : undefined,
      importSource: body.importSource,
      locationId: body.locationId,
      status: body.status,
    },
  });

  return NextResponse.json(serialize(vehicle));
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ vin: string }> }) {
  const { vin } = await params;
  await prisma.vehicle.delete({ where: { vin } });
  return NextResponse.json({ success: true });
}
