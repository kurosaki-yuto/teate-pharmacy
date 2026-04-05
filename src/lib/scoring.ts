import type { CheckFormData, CharacterMood } from "./types";

/**
 * 疲労度スコアを計算する（0-100、高いほど疲労が大きい）
 */
export function calculateFatigueScore(data: CheckFormData): number {
  // 疲労レベル（1-10）→ 0-40点
  const fatiguePoints = (data.fatigueLevel / 10) * 40;

  // 睡眠の質 → 0-20点
  const sleepPoints =
    data.sleepQuality === "bad" ? 20 : data.sleepQuality === "normal" ? 10 : 0;

  // 気分（1-5、低いほど悪い）→ 0-15点
  const moodPoints = ((5 - data.mood) / 4) * 15;

  // 食欲 → 0-10点
  const appetitePoints =
    data.appetite === "bad" ? 10 : data.appetite === "normal" ? 5 : 0;

  // 症状数 → 0-15点（最大5個まで計上）
  const symptomPoints = Math.min(data.selectedSymptoms.length, 5) * 3;

  const total = Math.round(
    fatiguePoints + sleepPoints + moodPoints + appetitePoints + symptomPoints
  );
  return Math.min(100, Math.max(0, total));
}

/**
 * スコアからキャラクターの気分を判定
 */
export function scoreToMood(score: number): CharacterMood {
  if (score <= 20) return "excellent";
  if (score <= 40) return "good";
  if (score <= 60) return "normal";
  if (score <= 80) return "poor";
  return "critical";
}

/**
 * スコアの状態ラベルを取得
 */
export function getScoreLabel(score: number): string {
  if (score <= 20) return "とても良好";
  if (score <= 40) return "良好";
  if (score <= 60) return "普通";
  if (score <= 80) return "やや疲労";
  return "疲労が溜まっています";
}

/**
 * スコアの色を取得
 */
export function getScoreColor(score: number): string {
  if (score <= 20) return "#4CAF50";
  if (score <= 40) return "#8BC34A";
  if (score <= 60) return "#FF9800";
  if (score <= 80) return "#F44336";
  return "#D32F2F";
}

/**
 * チェック結果から進化ポイントを計算
 */
export function calculateEvolutionPoints(params: {
  checkCompleted: boolean;
  consecutiveChecks: number;
  purchaseWithAfterCheck: boolean;
  improved: boolean;
}): number {
  let points = 0;
  if (params.checkCompleted) points += 10;
  if (params.consecutiveChecks >= 3) points += 15;
  if (params.consecutiveChecks >= 5) points += 25;
  if (params.consecutiveChecks >= 10) points += 50;
  if (params.purchaseWithAfterCheck) points += 20;
  if (params.improved) points += 30;
  return points;
}

/**
 * 進化に必要なポイント
 */
export function getEvolutionThreshold(stage: 1 | 2 | 3): number {
  if (stage === 1) return 100;
  if (stage === 2) return 500;
  return Infinity;
}
