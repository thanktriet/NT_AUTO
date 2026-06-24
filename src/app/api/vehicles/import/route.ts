import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const vehicles = body.vehicles as Array<Record<string, unknown>>;

  if (!Array.isArray(vehicles) || vehicles.length === 0) {
    return NextResponse.json({ error: "vehicles array is required" }, { status: 400 });
  }

  const results = { success: 0, errors: [] as Array<{ vin: string; error: string }> };

  for (const v of vehicles) {
    try {
      await prisma.vehicle.create({
        data: {
          vin: v.vin as string,
          brand: v.brand as string,
          model: v.model as string,
          version: (v.version as string) || null,
          colorExterior: v.colorExterior as string,
          colorInterior: (v.colorInterior as string) || null,
          year: v.year as number,
          engineNumber: (v.engineNumber as string) || null,
          fuel: (v.fuel as string) || null,
          priceImport: v.priceImport ? BigInt(v.priceImport as number) : null,
          priceList: v.priceList ? BigInt(v.priceList as number) : null,
          locationId: (v.locationId as string) || null,
          importDate: v.importDate ? new Date(v.importDate as string) : new Date(),
        },
      });
      results.success++;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      results.errors.push({ vin: v.vin as string, error: message });
    }
  }

  return NextResponse.json(results, { status: results.errors.length > 0 ? 207 : 201 });
}
