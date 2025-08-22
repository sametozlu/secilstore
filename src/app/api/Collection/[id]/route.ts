import { NextRequest, NextResponse } from "next/server";

// Per-collection mock data with items for edit screen
const collectionItems: Record<string, Array<{ id: number; name: string; category: string; price: number }>> = {
  "1": [
    { id: 101, name: "Tişört", category: "Üst", price: 299.9 },
    { id: 102, name: "Şort", category: "Alt", price: 399.9 },
    { id: 103, name: "Elbise", category: "Elbise", price: 899.0 },
  ],
  "2": [
    { id: 201, name: "Mont", category: "Üst", price: 1599.0 },
    { id: 202, name: "Kazak", category: "Üst", price: 699.9 },
    { id: 203, name: "Pantolon", category: "Alt", price: 799.0 },
  ],
  "3": [
    { id: 301, name: "Sweatshirt", category: "Üst", price: 549.0 },
    { id: 302, name: "Etek", category: "Alt", price: 499.9 },
    { id: 303, name: "Gömlek", category: "Üst", price: 649.0 },
  ],
};

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const items = collectionItems[id] ?? [];
  return NextResponse.json({ status: 200, message: null, data: { id, items } });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  if (!Array.isArray(body?.items)) {
    return NextResponse.json({ status: 400, message: "Geçersiz istek", data: null }, { status: 400 });
  }
  collectionItems[id] = body.items;
  return NextResponse.json({ status: 200, message: "Kaydedildi", data: { id } });
}


