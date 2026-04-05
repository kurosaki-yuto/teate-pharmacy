"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SYMPTOM_OPTIONS } from "@/lib/types";
import type { CheckFormData } from "@/lib/types";

interface CheckFormProps {
  onSubmit: (data: CheckFormData) => void;
}

export default function CheckForm({ onSubmit }: CheckFormProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<CheckFormData>({
    fatigueLevel: 5,
    sleepQuality: "normal",
    mood: 3,
    appetite: "normal",
    selectedSymptoms: [],
    comparedToLast: "same",
  });

  const steps = [
    // Step 0: 疲労度
    <div key="fatigue" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        今の疲労度は？
      </h3>
      <div className="flex flex-col items-center gap-3">
        <span className="text-4xl font-bold text-emerald-600">
          {data.fatigueLevel}
        </span>
        <input
          type="range"
          min={1}
          max={10}
          value={data.fatigueLevel}
          onChange={(e) =>
            setData({ ...data, fatigueLevel: Number(e.target.value) })
          }
          className="w-full accent-emerald-600"
        />
        <div className="flex w-full justify-between text-xs text-gray-400">
          <span>元気</span>
          <span>とても疲れている</span>
        </div>
      </div>
    </div>,

    // Step 1: 睡眠の質
    <div key="sleep" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        睡眠の質は？
      </h3>
      <div className="flex justify-center gap-3">
        {(["good", "normal", "bad"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setData({ ...data, sleepQuality: v })}
            className={`rounded-2xl border-2 px-6 py-3 text-sm font-medium transition-all ${
              data.sleepQuality === v
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            {v === "good" ? "😴 良い" : v === "normal" ? "😐 普通" : "😵 悪い"}
          </button>
        ))}
      </div>
    </div>,

    // Step 2: 気分
    <div key="mood" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        今の気分は？
      </h3>
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((v) => (
          <button
            key={v}
            onClick={() => setData({ ...data, mood: v })}
            className={`flex h-14 w-14 items-center justify-center rounded-full text-xl transition-all ${
              data.mood === v
                ? "bg-emerald-500 text-white scale-110 shadow-lg"
                : "bg-gray-100 text-gray-400 hover:bg-gray-200"
            }`}
          >
            {v === 1 ? "😫" : v === 2 ? "😞" : v === 3 ? "😐" : v === 4 ? "😊" : "😆"}
          </button>
        ))}
      </div>
    </div>,

    // Step 3: 食欲
    <div key="appetite" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        食欲はありますか？
      </h3>
      <div className="flex justify-center gap-3">
        {(["good", "normal", "bad"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setData({ ...data, appetite: v })}
            className={`rounded-2xl border-2 px-6 py-3 text-sm font-medium transition-all ${
              data.appetite === v
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            {v === "good"
              ? "🍚 ある"
              : v === "normal"
                ? "🍙 普通"
                : "😮‍💨 ない"}
          </button>
        ))}
      </div>
    </div>,

    // Step 4: 症状
    <div key="symptoms" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        気になる症状は？
      </h3>
      <p className="text-center text-xs text-gray-400">
        複数選択可
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {SYMPTOM_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() =>
              setData({
                ...data,
                selectedSymptoms: data.selectedSymptoms.includes(s)
                  ? data.selectedSymptoms.filter((x) => x !== s)
                  : [...data.selectedSymptoms, s],
              })
            }
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              data.selectedSymptoms.includes(s)
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>,

    // Step 5: 前回比較
    <div key="compared" className="space-y-4">
      <h3 className="text-center text-lg font-bold text-gray-800">
        前回と比べてどうですか？
      </h3>
      <div className="flex justify-center gap-3">
        {(["improved", "same", "worse"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setData({ ...data, comparedToLast: v })}
            className={`rounded-2xl border-2 px-5 py-3 text-sm font-medium transition-all ${
              data.comparedToLast === v
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            {v === "improved"
              ? "⬆️ 良くなった"
              : v === "same"
                ? "➡️ 変わらない"
                : "⬇️ 悪くなった"}
          </button>
        ))}
      </div>
    </div>,
  ];

  const totalSteps = steps.length;
  const isLast = step === totalSteps - 1;

  return (
    <div className="space-y-6">
      {/* プログレスバー */}
      <div className="flex gap-1">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-emerald-500" : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {/* 質問 */}
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.2 }}
        className="min-h-[180px]"
      >
        {steps[step]}
      </motion.div>

      {/* ナビゲーション */}
      <div className="flex justify-between gap-3">
        <button
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
          className="rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-30"
        >
          戻る
        </button>
        <button
          onClick={() => {
            if (isLast) {
              onSubmit(data);
            } else {
              setStep((s) => s + 1);
            }
          }}
          className="flex-1 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
        >
          {isLast ? "結果を見る" : "次へ"}
        </button>
      </div>
    </div>
  );
}
