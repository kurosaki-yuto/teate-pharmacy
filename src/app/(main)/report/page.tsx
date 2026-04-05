"use client";

import { useAppStore } from "@/lib/store";
import Character from "@/components/Character";
import FatigueGauge from "@/components/FatigueGauge";
import ScoreChart from "@/components/ScoreChart";
import Link from "next/link";
import { ClipboardCheck, TrendingDown, TrendingUp, Minus } from "lucide-react";

export default function ReportPage() {
  const { character, healthChecks, latestScore, consecutiveChecks, diagnosisCompleted } =
    useAppStore();

  if (!diagnosisCompleted) {
    return (
      <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 px-6">
        <p className="text-sm text-gray-500">まずは体質診断を行いましょう</p>
        <Link
          href="/diagnosis"
          className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white"
        >
          体質診断へ
        </Link>
      </div>
    );
  }

  // 統計
  const scores = healthChecks.map((c) => c.fatigueScore);
  const avg =
    scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : null;
  const best = scores.length > 0 ? Math.min(...scores) : null;
  const worst = scores.length > 0 ? Math.max(...scores) : null;
  const trend =
    scores.length >= 2 ? scores[scores.length - 1] - scores[scores.length - 2] : 0;

  // 症状ランキング
  const symptomCounts: Record<string, number> = {};
  healthChecks.forEach((c) =>
    c.symptoms.forEach((s) => {
      symptomCounts[s] = (symptomCounts[s] || 0) + 1;
    })
  );
  const topSymptoms = Object.entries(symptomCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6 px-4 pt-6 pb-4">
      <h1 className="text-xl font-bold text-gray-800">健康レポート</h1>

      {/* キャラクター＆現在スコア */}
      {character && (
        <div className="flex items-center gap-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-5">
          <Character character={character} size="sm" />
          <div className="flex-1">
            {latestScore !== null ? (
              <FatigueGauge score={latestScore} size="sm" />
            ) : (
              <p className="text-center text-sm text-gray-400">未チェック</p>
            )}
          </div>
        </div>
      )}

      {/* 統計カード */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white p-3 text-center shadow-sm">
          <p className="text-[10px] text-gray-400">チェック回数</p>
          <p className="mt-1 text-xl font-bold text-gray-800">
            {healthChecks.length}
          </p>
        </div>
        <div className="rounded-xl bg-white p-3 text-center shadow-sm">
          <p className="text-[10px] text-gray-400">平均スコア</p>
          <p className="mt-1 text-xl font-bold text-gray-800">
            {avg ?? "-"}
          </p>
        </div>
        <div className="rounded-xl bg-white p-3 text-center shadow-sm">
          <p className="text-[10px] text-gray-400">連続チェック</p>
          <p className="mt-1 text-xl font-bold text-emerald-600">
            {consecutiveChecks}
          </p>
        </div>
      </div>

      {/* トレンド */}
      {scores.length >= 2 && (
        <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
          {trend < 0 ? (
            <TrendingDown size={20} className="text-emerald-500" />
          ) : trend > 0 ? (
            <TrendingUp size={20} className="text-rose-500" />
          ) : (
            <Minus size={20} className="text-gray-400" />
          )}
          <p className="text-sm text-gray-600">
            前回比{" "}
            <span
              className={`font-bold ${
                trend < 0 ? "text-emerald-600" : trend > 0 ? "text-rose-600" : "text-gray-500"
              }`}
            >
              {trend > 0 ? "+" : ""}
              {trend}点
            </span>
          </p>
        </div>
      )}

      {/* スコア推移グラフ */}
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-bold text-gray-700">
          疲労度の推移
        </h2>
        <ScoreChart checks={healthChecks} />
      </div>

      {/* ベスト・ワースト */}
      {best !== null && worst !== null && (
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-emerald-50 p-3 text-center">
            <p className="text-[10px] text-emerald-500">ベストスコア</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">{best}</p>
          </div>
          <div className="rounded-xl bg-rose-50 p-3 text-center">
            <p className="text-[10px] text-rose-400">ワーストスコア</p>
            <p className="mt-1 text-2xl font-bold text-rose-500">{worst}</p>
          </div>
        </div>
      )}

      {/* 症状ランキング */}
      {topSymptoms.length > 0 && (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-700">
            よく記録される症状
          </h2>
          <div className="space-y-2">
            {topSymptoms.map(([symptom, count], i) => (
              <div key={symptom} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                  {i + 1}
                </span>
                <span className="flex-1 text-sm text-gray-700">{symptom}</span>
                <span className="text-xs text-gray-400">{count}回</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* チェックボタン */}
      <Link
        href="/check"
        className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-200"
      >
        <ClipboardCheck size={18} />
        疲労チェックをする
      </Link>
    </div>
  );
}
