"use client";

import { useAppStore } from "@/lib/store";
import Character from "@/components/Character";
import FatigueGauge from "@/components/FatigueGauge";
import ProductCard from "@/components/ProductCard";
import { getRecommendedProducts } from "@/lib/products-data";
import { getScoreLabel } from "@/lib/scoring";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ShoppingBag, TrendingDown, TrendingUp, Minus } from "lucide-react";

export default function CheckResultPage() {
  const { character, constitution, healthChecks, addToCart } = useAppStore();

  const latest = healthChecks[healthChecks.length - 1];
  const previous = healthChecks.length > 1 ? healthChecks[healthChecks.length - 2] : null;

  if (!latest || !character || !constitution) {
    return (
      <div className="flex min-h-[70dvh] items-center justify-center">
        <Link href="/check" className="text-emerald-600 underline">
          チェックする
        </Link>
      </div>
    );
  }

  const diff = previous ? latest.fatigueScore - previous.fatigueScore : 0;
  const recommended = getRecommendedProducts(constitution, latest.symptoms).slice(0, 2);

  return (
    <div className="px-5 pt-6 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* スコア */}
        <div className="text-center">
          <h1 className="text-lg font-bold text-gray-800">チェック結果</h1>
          <div className="mt-4 flex justify-center">
            <FatigueGauge score={latest.fatigueScore} size="lg" />
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {getScoreLabel(latest.fatigueScore)}
          </p>
        </div>

        {/* 前回比較 */}
        {previous && (
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-gray-50 p-4">
            {diff < 0 ? (
              <TrendingDown size={20} className="text-emerald-500" />
            ) : diff > 0 ? (
              <TrendingUp size={20} className="text-rose-500" />
            ) : (
              <Minus size={20} className="text-gray-400" />
            )}
            <span
              className={`text-sm font-bold ${
                diff < 0
                  ? "text-emerald-600"
                  : diff > 0
                    ? "text-rose-600"
                    : "text-gray-500"
              }`}
            >
              前回比 {diff > 0 ? "+" : ""}
              {diff}点
              {diff < 0 ? "（改善）" : diff > 0 ? "（悪化）" : "（変化なし）"}
            </span>
          </div>
        )}

        {/* キャラクターコメント */}
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
          <div className="flex items-start gap-3">
            {character && <Character character={character} size="sm" showInfo={false} />}
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-gray-700">
                {latest.fatigueScore <= 30
                  ? "調子いいね！この調子で頑張ろう！"
                  : latest.fatigueScore <= 60
                    ? "少し疲れ気味かな。ちゃんと休んでね。"
                    : "だいぶ疲れてるみたい…。無理しないでね。"}
              </p>
            </div>
          </div>
        </div>

        {/* 症状タグ */}
        {latest.symptoms.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium text-gray-400">
              記録された症状
            </p>
            <div className="flex flex-wrap gap-1.5">
              {latest.symptoms.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-orange-50 px-2.5 py-1 text-xs text-orange-600"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* おすすめ商品 */}
        {recommended.length > 0 && (
          <section>
            <h2 className="mb-2 text-sm font-bold text-gray-700">
              あなたにおすすめ
            </h2>
            <div className="space-y-2">
              {recommended.map((p) => (
                <ProductCard key={p.id} product={p} compact onAddToCart={addToCart} />
              ))}
            </div>
          </section>
        )}

        {/* アクション */}
        <div className="flex gap-3">
          <Link
            href="/"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 py-3 text-sm font-medium text-gray-600"
          >
            <Home size={18} />
            ホーム
          </Link>
          <Link
            href="/shop"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-bold text-white"
          >
            <ShoppingBag size={18} />
            ショップ
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
