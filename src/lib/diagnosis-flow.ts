import type { DiagnosisQuestion, ConstitutionType } from "./types";

export const diagnosisQuestions: DiagnosisQuestion[] = [
  // === 第1段階：大分類 ===
  {
    id: "q1",
    text: "最近、疲れが取れにくいと感じますか？",
    yesNext: "q2a",
    noNext: "q2b",
  },
  // === 疲れやすい系統 ===
  {
    id: "q2a",
    text: "朝起きた時点ですでに疲れていますか？",
    yesNext: "q3a",
    noNext: "q3b",
  },
  {
    id: "q3a",
    text: "睡眠時間は6時間以上取れていますか？",
    yesNext: "q4a",
    noNext: "q4b",
  },
  {
    id: "q4a",
    text: "寝つきが悪い、または夜中に目が覚めることがありますか？",
    yesNext: "q5a",
    noNext: "q5b",
  },
  {
    id: "q5a",
    text: "不安感や心配事が多いですか？",
    yesNext: null,
    noNext: null,
    yesResult: "fire",
    noResult: "wood",
  },
  {
    id: "q5b",
    text: "食後に眠くなりやすいですか？",
    yesNext: null,
    noNext: null,
    yesResult: "earth",
    noResult: "water",
  },
  {
    id: "q4b",
    text: "ストレスを感じると頭痛や肩こりが出やすいですか？",
    yesNext: null,
    noNext: "q5c",
    yesResult: "wood",
  },
  {
    id: "q5c",
    text: "手足が冷えやすいですか？",
    yesNext: null,
    noNext: null,
    yesResult: "water",
    noResult: "earth",
  },
  {
    id: "q3b",
    text: "日中、集中力が続かないと感じますか？",
    yesNext: "q4c",
    noNext: "q4d",
  },
  {
    id: "q4c",
    text: "イライラしやすいですか？",
    yesNext: null,
    noNext: null,
    yesResult: "wood",
    noResult: "fire",
  },
  {
    id: "q4d",
    text: "肌荒れや乾燥が気になりますか？",
    yesNext: null,
    noNext: null,
    yesResult: "metal",
    noResult: "earth",
  },
  // === 疲れにくい系統 ===
  {
    id: "q2b",
    text: "冷え性やむくみが気になりますか？",
    yesNext: "q3c",
    noNext: "q3d",
  },
  {
    id: "q3c",
    text: "トイレの回数が多い、またはむくみやすいですか？",
    yesNext: null,
    noNext: "q4e",
    yesResult: "water",
  },
  {
    id: "q4e",
    text: "手足の末端が特に冷えますか？",
    yesNext: null,
    noNext: null,
    yesResult: "water",
    noResult: "metal",
  },
  {
    id: "q3d",
    text: "のどや鼻のトラブルが多いですか？",
    yesNext: null,
    noNext: "q4f",
    yesResult: "metal",
  },
  {
    id: "q4f",
    text: "甘いものや炭水化物が好きですか？",
    yesNext: null,
    noNext: null,
    yesResult: "earth",
    noResult: "fire",
  },
];

/**
 * IDから質問を取得
 */
export function getQuestion(id: string): DiagnosisQuestion | undefined {
  return diagnosisQuestions.find((q) => q.id === id);
}

/**
 * 回答から体質タイプを確定
 */
export function determineConstitution(
  questionId: string,
  answer: boolean
): ConstitutionType | null {
  const q = getQuestion(questionId);
  if (!q) return null;

  if (answer) {
    if (q.yesResult) return q.yesResult;
    return null; // 次の質問へ
  } else {
    if (q.noResult) return q.noResult;
    return null; // 次の質問へ
  }
}

/**
 * 次の質問IDを取得
 */
export function getNextQuestionId(
  questionId: string,
  answer: boolean
): string | null {
  const q = getQuestion(questionId);
  if (!q) return null;
  return answer ? q.yesNext : q.noNext;
}
