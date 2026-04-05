"use client";

import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import CheckForm from "@/components/CheckForm";
import type { CheckFormData } from "@/lib/types";
import Link from "next/link";

export default function CheckPage() {
  const router = useRouter();
  const { diagnosisCompleted, addHealthCheck, addEvolutionPoints } = useAppStore();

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

  const handleSubmit = (data: CheckFormData) => {
    const check = addHealthCheck(data);
    // 進化ポイント付与
    addEvolutionPoints(10);
    // 結果ページへ
    router.push(`/check/result?id=${check.id}`);
  };

  return (
    <div className="px-5 pt-6 pb-4">
      <div className="mb-6 text-center">
        <span className="text-3xl">📋</span>
        <h1 className="mt-2 text-lg font-bold text-gray-800">疲労チェック</h1>
        <p className="mt-1 text-xs text-gray-400">
          6つの質問に答えるだけ（約30秒）
        </p>
      </div>

      <CheckForm onSubmit={handleSubmit} />
    </div>
  );
}
