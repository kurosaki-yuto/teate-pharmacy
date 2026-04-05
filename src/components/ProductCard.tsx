"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/types";
import { ShoppingCart, Tag } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (id: string) => void;
  compact?: boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  compact = false,
}: ProductCardProps) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className={`group block overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md ${
        compact ? "flex items-center gap-3 p-3" : ""
      }`}
    >
      {/* 画像プレースホルダー */}
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 ${
          compact ? "h-16 w-16 flex-shrink-0 rounded-xl" : "h-40 w-full"
        }`}
      >
        <span className={compact ? "text-2xl" : "text-4xl"}>
          {product.category === "kampo" && "🌿"}
          {product.category === "supplement" && "💊"}
          {product.category === "tea" && "🍵"}
          {product.category === "goods" && "🧖"}
        </span>
      </div>

      <div className={compact ? "flex-1 min-w-0" : "p-4"}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
              {CATEGORY_LABELS[product.category]}
            </span>
            <h3
              className={`mt-1 font-bold text-gray-900 group-hover:text-emerald-700 transition-colors ${
                compact ? "text-sm truncate" : "text-base"
              }`}
            >
              {product.name}
            </h3>
          </div>
        </div>

        {!compact && (
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {product.trialPrice && (
              <span className="flex items-center gap-0.5 text-sm font-bold text-rose-600">
                <Tag size={12} />
                {product.trialPrice.toLocaleString()}円
              </span>
            )}
            <span
              className={`text-gray-500 ${
                product.trialPrice ? "text-xs line-through" : "text-sm font-bold"
              }`}
            >
              {product.price.toLocaleString()}円
            </span>
          </div>

          {onAddToCart && !compact && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(product.id);
              }}
              className="flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-700"
            >
              <ShoppingCart size={14} />
              カート
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
