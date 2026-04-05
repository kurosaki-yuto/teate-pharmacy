import { NextRequest } from "next/server";
import { calculateFatigueScore, scoreToMood, calculateEvolutionPoints } from "@/lib/scoring";
import type { CheckFormData } from "@/lib/types";

/**
 * 疲労チェック API
 * クライアントサイドでも計算しているが、サーバーサイドでの検証用
 */
export async function POST(request: NextRequest) {
  try {
    const body: CheckFormData = await request.json();

    const fatigueScore = calculateFatigueScore(body);
    const mood = scoreToMood(fatigueScore);
    const evolutionPoints = calculateEvolutionPoints({
      checkCompleted: true,
      consecutiveChecks: 1, // クライアントから送信してもらう想定
      purchaseWithAfterCheck: false,
      improved: body.comparedToLast === "improved",
    });

    return Response.json({
      fatigueScore,
      mood,
      evolutionPoints,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return Response.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
