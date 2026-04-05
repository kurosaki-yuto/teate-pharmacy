"use client";

import { use } from "react";
import { sampleProducts } from "@/lib/products-data";
import { useAppStore } from "@/lib/store";
import { CATEGORY_LABELS, CONSTITUTION_LABELS } from "@/lib/types";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Tag, Clock, Leaf } from "lucide-react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { addToCart, constitution } = useAppStore();

  const product = sampleProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-4">
        <p className="text-gray-500">商品が見つかりません</p>
        <Link href="/shop" className="text-emerald-600 underline">
          ショップに戻る
        </Link>
      </div>
    );
  }

  const isRecommended =
    constitution && product.targetConstitutions.includes(constitution);

  return (
    <div className="pb-4">
      {/* ヘッダー画像 */}
      <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <Link
          href="/shop"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <span className="text-7xl">
          {product.category === "kampo" && "🌿"}
          {product.category === "supplement" && "💊"}
          {product.category === "tea" && "🍵"}
          {product.category === "goods" && "🧖"}
        </span>
      </div>

      <div className="space-y-5 px-5 pt-5">
        {/* 基本情報 */}
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              {CATEGORY_LABELS[product.category]}
            </span>
            {isRecommended && (
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                <Leaf size={12} />
                あなたにおすすめ
              </span>
            )}
          </div>
          <h1 className="mt-2 text-xl font-bold text-gray-800">
            {product.name}
          </h1>
        </div>

        {/* 価格 */}
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="flex items-baseline gap-3">
            {product.trialPrice && (
              <div>
                <p className="text-xs text-gray-400">お試し価格</p>
                <p className="flex items-center gap-1 text-2xl font-bold text-rose-600">
                  <Tag size={18} />
                  {product.trialPrice.toLocaleString()}
                  <span className="text-base">円</span>
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-400">通常価格</p>
              <p
                className={`text-lg font-bold ${
                  product.trialPrice
                    ? "text-gray-400 line-through"
                    : "text-gray-800"
                }`}
              >
                {product.price.toLocaleString()}円
              </p>
            </div>
          </div>
        </div>

        {/* 説明 */}
        <div>
          <h2 className="text-sm font-bold text-gray-700">商品説明</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>
        </div>

        {/* 詳細情報 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-gray-50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock size={14} />
              使用期間目安
            </div>
            <p className="mt-1 text-sm font-bold text-gray-700">
              約{product.usageDurationDays}日分
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Leaf size={14} />
              対象体質
            </div>
            <p className="mt-1 text-xs font-medium text-gray-700">
              {product.targetConstitutions
                .map((c) => CONSTITUTION_LABELS[c])
                .join("、")}
            </p>
          </div>
        </div>

        {/* 対象症状 */}
        <div>
          <h2 className="text-sm font-bold text-gray-700">こんな症状に</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.targetSymptoms.map((s) => (
              <span
                key={s}
                className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* 免責事項 */}
        <p className="text-[10px] leading-relaxed text-gray-300">
          ※本商品は医薬品ではありません。効果には個人差があります。
          体調に異常を感じた場合は使用を中止し、医師にご相談ください。
        </p>

        {/* 購入ボタン */}
        <div className="sticky bottom-16 flex gap-3 bg-white/95 py-3 backdrop-blur-sm">
          <button
            onClick={() => addToCart(product.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-4 text-base font-bold text-white shadow-lg shadow-emerald-200 transition-colors hover:bg-emerald-700 active:scale-[0.98]"
          >
            <ShoppingCart size={20} />
            カートに追加
          </button>
        </div>
      </div>
    </div>
  );
}
