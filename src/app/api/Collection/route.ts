import { NextResponse } from "next/server";

// Simple in-memory mock for collections
const mockCollections = [
  {
    id: 1,
    type: 0,
    info: { id: 1, name: "Yaz Koleksiyonu", url: "/yaz", description: "Yaz ürünleri" },
  },
  {
    id: 2,
    type: 0,
    info: { id: 2, name: "Kış Koleksiyonu", url: "/kis", description: "Kış ürünleri" },
  },
  {
    id: 3,
    type: 0,
    info: { id: 3, name: "İndirim", url: "/indirim", description: "İndirimli ürünler" },
  },
];

export async function GET() {
  return NextResponse.json({ status: 200, message: null, data: mockCollections });
}


