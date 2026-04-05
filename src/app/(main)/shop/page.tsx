"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { sampleProducts } from "@/lib/products-data";
import ProductCard from "@/components/ProductCard";
import { CATEGORY_LABELS } from "@/lib/types";
import type { ProductCategory } from "@/lib/types";

const categories: (ProductCategory | "all")[] = [
  "all",
  "kampo",
  "supplement",
  "tea",
  "goods",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | "all"
  >("all");
  const { constitution, addToCart } = useAppStore();

  const filtered =
    selectedCategory === "all"
      ? sampleProducts
      : sampleProducts.filter((p) => p.category === selectedCategory);

  // 体質に合った商品を上に
  const sorted = [...filtered].sort((a, b) => {
    if (!constitution) return 0;
    const aMatch = a.targetConstitutions.includes(constitution) ? 1 : 0;
    const bMatch = b.targetConstitutions.includes(constitution) ? 1 : 0;
    return bMatch - aMatch;
  });

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-xl font-bold text-gray-800">ショップ</h1>
      <p className="mt-1 text-xs text-gray-400">
        {constitution
          ? "あなたの体質に合った商品を優先表示しています"
          : "体質診断をすると、おすすめ商品が表示されます"}
      </p>

      {/* カテゴリフィルター */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-emerald-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat === "all" ? "すべて" : CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* 商品グリッド */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {sorted.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400">商品が見つかりません</p>
        </div>
      )}
    </div>
  );
}
