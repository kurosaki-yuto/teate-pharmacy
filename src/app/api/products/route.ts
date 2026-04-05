import { NextRequest } from "next/server";
import { sampleProducts, getRecommendedProducts } from "@/lib/products-data";
import type { ConstitutionType, ProductCategory } from "@/lib/types";

/**
 * 商品一覧・レコメンドAPI
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category") as ProductCategory | null;
  const constitution = searchParams.get("constitution") as ConstitutionType | null;
  const symptoms = searchParams.get("symptoms")?.split(",").filter(Boolean) || [];

  let products = sampleProducts.filter((p) => p.isActive);

  // カテゴリフィルタ
  if (category) {
    products = products.filter((p) => p.category === category);
  }

  // 体質ベースのレコメンド
  if (constitution) {
    products = getRecommendedProducts(constitution, symptoms);
    if (category) {
      products = products.filter((p) => p.category === category);
    }
  }

  return Response.json({ products });
}
