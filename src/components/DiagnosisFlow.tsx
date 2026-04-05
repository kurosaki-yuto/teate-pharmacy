"use client";

import { useState } from "react";
import { getQuestion, getNextQuestionId, determineConstitution } from "@/lib/diagnosis-flow";
import type { ConstitutionType } from "@/lib/types";

interface DiagnosisFlowProps {
  onComplete: (result: ConstitutionType) => void;
}

export default function DiagnosisFlow({ onComplete }: DiagnosisFlowProps) {
  const [currentId, setCurrentId] = useState("q1");
  const [history, setHistory] = useState<string[]>([]);
  const [answeredCount, setAnsweredCount] = useState(0);

  const question = getQuestion(currentId);

  function handleAnswer(answer: boolean) {
    if (!question) return;

    const result = determineConstitution(currentId, answer);
    if (result) {
      onComplete(result);
      return;
    }

    const nextId = getNextQuestionId(currentId, answer);
    if (nextId) {
      setHistory((h) => [...h, currentId]);
      setCurrentId(nextId);
      setAnsweredCount((c) => c + 1);
    }
  }

  function handleBack() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setCurrentId(prev);
    setAnsweredCount((c) => c - 1);
  }

  if (!question) return null;

  const estimatedTotal = 6;
  const progress = Math.min((answeredCount / estimatedTotal) * 100, 95);

  return (
    <div className="space-y-8">
      {/* プログレスバー */}
      <div className="space-y-1">
        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-xs text-gray-400">
          {answeredCount === 0 ? "はじめましょう" : "あと少しで完了です"}
        </p>
      </div>

      {/* 質問 */}
      <div className="space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-center text-lg font-bold leading-relaxed text-gray-800">
            {question.text}
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => handleAnswer(true)}
            className="flex-1 rounded-2xl border-2 border-emerald-500 bg-emerald-50 py-4 text-lg font-bold text-emerald-700 transition-all hover:bg-emerald-100 active:scale-95"
          >
            はい
          </button>
          <button
            onClick={() => handleAnswer(false)}
            className="flex-1 rounded-2xl border-2 border-gray-300 bg-white py-4 text-lg font-bold text-gray-600 transition-all hover:bg-gray-50 active:scale-95"
          >
            いいえ
          </button>
        </div>
      </div>

      {/* 戻るボタン */}
      {history.length > 0 && (
        <button
          onClick={handleBack}
          className="mx-auto block text-sm text-gray-400 underline hover:text-gray-600"
        >
          前の質問に戻る
        </button>
      )}
    </div>
  );
}
