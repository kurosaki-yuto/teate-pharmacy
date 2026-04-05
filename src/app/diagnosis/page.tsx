"use client";

import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import DiagnosisFlow from "@/components/DiagnosisFlow";
import type { ConstitutionType } from "@/lib/types";

export default function DiagnosisPage() {
  const router = useRouter();
  const { setConstitution, setDiagnosisCompleted, initCharacter } =
    useAppStore();

  const handleComplete = (result: ConstitutionType) => {
    setConstitution(result);
    initCharacter(result);
    setDiagnosisCompleted(true);
    router.push("/diagnosis/result");
  };

  return (
    <div className="mx-auto min-h-dvh max-w-lg bg-white px-6 py-8">
      <div className="mb-8 text-center">
        <span className="text-4xl">🔍</span>
        <h1 className="mt-3 text-xl font-bold text-gray-800">体質診断</h1>
        <p className="mt-1 text-sm text-gray-500">
          質問に「はい」「いいえ」で答えてください
        </p>
      </div>

      <DiagnosisFlow onComplete={handleComplete} />
    </div>
  );
}
