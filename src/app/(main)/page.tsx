"use client";

import { useAppStore } from "@/lib/store";
import Character from "@/components/Character";
import FatigueGauge from "@/components/FatigueGauge";
import ProductCard from "@/components/ProductCard";
import { getRecommendedProducts } from "@/lib/products-data";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Sparkles } from "lucide-react";

export default function HomePage() {
  const { character, constitution, latestScore, diagnosisCompleted, healthChecks, addToCart } =
    useAppStore();

  // 未診断
  if (!diagnosisCompleted || !constitution) {
    return (
      <div className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 px-6">
        <div className="text-6xl">🌿</div>
        <h1 className="text-2xl font-bold text-gray-800">手当薬局</h1>
        <p className="text-center text-sm leading-relaxed text-gray-500">
          あなたの疲れに寄り添う、
          <br />
          パーソナル健康管理アプリ
        </p>
        <Link
          href="/diagnosis"
          className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 active:scale-95"
        >
          <Sparkles size={20} />
          体質診断をはじめる
        </Link>
        <p className="text-xs text-gray-400">所要時間：約2分</p>
      </div>
    );
  }

  const recommended = getRecommendedProducts(
    constitution,
    healthChecks[healthChecks.length - 1]?.symptoms || []
  ).slice(0, 3);

  return (
    <div className="space-y-6 px-4 pt-6 pb-4">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">手当薬局</h1>
          <p className="text-xs text-gray-400">
            {new Date().toLocaleDateString("ja-JP", {
              month: "long",
              day: "numeric",
              weekday: "short",
            })}
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
          <span className="text-lg">🌿</span>
        </div>
      </div>

      {/* キャラクター + スコア */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
        <div className="flex items-center gap-6">
          {character && <Character character={character} size="md" />}
          <div className="flex-1">
            {latestScore !== null ? (
              <FatigueGauge score={latestScore} size="sm" />
            ) : (
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  まだチェックしていません
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* チェック促進 */}
      <Link
        href="/check"
        className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
            <ClipboardCheck size={20} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">
              {latestScore !== null ? "疲労度を再チェック" : "疲労度をチェックする"}
            </p>
            <p className="text-xs text-gray-400">30秒で完了</p>
          </div>
        </div>
        <ArrowRight size={18} className="text-gray-400" />
      </Link>

      {/* おすすめ商品 */}
      {recommended.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-800">
              あなたへのおすすめ
            </h2>
            <Link
              href="/shop"
              className="text-xs font-medium text-emerald-600 hover:underline"
            >
              すべて見る
            </Link>
          </div>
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

      {/* チェック履歴サマリー */}
      {healthChecks.length > 0 && (
        <Link
          href="/report"
          className="block rounded-2xl bg-gray-50 p-4 text-center"
        >
          <p className="text-xs text-gray-400">
            チェック回数: {healthChecks.length}回
          </p>
          <p className="mt-1 text-sm font-medium text-emerald-600 hover:underline">
            レポートを見る →
          </p>
        </Link>
      )}
    </div>
  );
}
