// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts } from '@/app/lib/api';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sortOrder = searchParams.get('sortOrder') as 'asc' | 'desc';
  const category = searchParams.get('category') || '';

  const data = await getAllProducts(sortOrder, category);

  const products = category
    ? data.products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      )
    : data.products;

  return NextResponse.json({ products });
}
