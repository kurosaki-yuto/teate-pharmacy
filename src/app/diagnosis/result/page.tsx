"use client";

import { useAppStore } from "@/lib/store";
import Character from "@/components/Character";
import ProductCard from "@/components/ProductCard";
import { getRecommendedProducts } from "@/lib/products-data";
import {
  CONSTITUTION_LABELS,
  CONSTITUTION_DESCRIPTIONS,
  CONSTITUTION_COLORS,
} from "@/lib/types";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ShoppingBag } from "lucide-react";

export default function DiagnosisResultPage() {
  const { constitution, character, addToCart } = useAppStore();

  if (!constitution || !character) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Link href="/diagnosis" className="text-emerald-600 underline">
          体質診断をする
        </Link>
      </div>
    );
  }

  const recommended = getRecommendedProducts(constitution).slice(0, 3);

  return (
    <div className="mx-auto min-h-dvh max-w-lg bg-white px-6 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        {/* 結果ヘッダー */}
        <div className="text-center">
          <p className="text-sm text-gray-400">あなたの体質タイプは…</p>
          <h1
            className="mt-2 text-3xl font-bold"
            style={{ color: CONSTITUTION_COLORS[constitution] }}
          >
            {CONSTITUTION_LABELS[constitution]}
          </h1>
        </div>

        {/* キャラクター */}
        <div className="flex justify-center">
          <Character character={character} size="lg" />
        </div>

        {/* 体質説明 */}
        <div className="rounded-2xl bg-gray-50 p-5">
          <h2 className="text-sm font-bold text-gray-700">体質の特徴</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {CONSTITUTION_DESCRIPTIONS[constitution]}
          </p>
        </div>

        {/* おすすめ商品 */}
        {recommended.length > 0 && (
          <section>
            <h2 className="mb-3 text-base font-bold text-gray-800">
              あなたにおすすめの商品
            </h2>
            <div className="space-y-3">
              {recommended.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  compact
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </section>
        )}

        {/* アクション */}
        <div className="flex gap-3">
          <Link
            href="/"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            <Home size={18} />
            ホームへ
          </Link>
          <Link
            href="/shop"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            <ShoppingBag size={18} />
            ショップへ
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
