// ===== 体質タイプ =====
export type ConstitutionType = "wood" | "fire" | "earth" | "metal" | "water";

export const CONSTITUTION_LABELS: Record<ConstitutionType, string> = {
  wood: "肝（木）タイプ",
  fire: "心（火）タイプ",
  earth: "脾（土）タイプ",
  metal: "肺（金）タイプ",
  water: "腎（水）タイプ",
};

export const CONSTITUTION_COLORS: Record<ConstitutionType, string> = {
  wood: "#4CAF50",
  fire: "#F44336",
  earth: "#FF9800",
  metal: "#9E9E9E",
  water: "#2196F3",
};

export const CONSTITUTION_DESCRIPTIONS: Record<ConstitutionType, string> = {
  wood: "ストレスを溜めやすく、イライラや頭痛が出やすいタイプ。肝の気の巡りを整えることが大切です。",
  fire: "不安や動悸が出やすく、眠りが浅いタイプ。心の働きを落ち着かせるケアが効果的です。",
  earth: "胃腸が弱く、疲れやすいタイプ。消化機能を高め、気を補うことが重要です。",
  metal: "肌荒れや呼吸器のトラブルが出やすいタイプ。肺を潤し、免疫力を高めるケアが合います。",
  water: "冷えやすく、腰痛やむくみが出やすいタイプ。腎を温め、水分代謝を改善することが大切です。",
};

// ===== キャラクター =====
export type CharacterMood = "excellent" | "good" | "normal" | "poor" | "critical";

export const MOOD_LABELS: Record<CharacterMood, string> = {
  excellent: "絶好調",
  good: "元気",
  normal: "普通",
  poor: "不調",
  critical: "要注意",
};

export const MOOD_EMOJIS: Record<CharacterMood, string> = {
  excellent: "😆",
  good: "😊",
  normal: "😐",
  poor: "😞",
  critical: "😫",
};

export interface CharacterState {
  type: ConstitutionType;
  stage: 1 | 2 | 3;
  evolutionPoints: number;
  mood: CharacterMood;
}

// ===== ユーザー =====
export interface User {
  id: string;
  lineUserId?: string;
  name: string;
  age?: number;
  gender?: string;
  constitution?: ConstitutionType;
  character?: CharacterState;
  createdAt: string;
}

// ===== 疲労チェック =====
export type CheckType = "initial" | "regular" | "before" | "after";

export interface HealthCheck {
  id: string;
  userId: string;
  checkType: CheckType;
  fatigueScore: number; // 0-100
  sleepQuality: "good" | "normal" | "bad";
  moodScore: number; // 1-5
  symptoms: string[];
  comparedToLast?: "improved" | "same" | "worse";
  relatedPurchaseId?: string;
  createdAt: string;
}

// ===== 商品 =====
export type ProductCategory = "kampo" | "supplement" | "tea" | "goods";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  kampo: "漢方薬",
  supplement: "サプリメント",
  tea: "薬膳茶・ハーブティー",
  goods: "セルフケアグッズ",
};

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  trialPrice?: number;
  targetConstitutions: ConstitutionType[];
  targetSymptoms: string[];
  usageDurationDays: number;
  imageUrl: string;
  isActive: boolean;
}

// ===== 購入 =====
export interface Purchase {
  id: string;
  userId: string;
  productId: string;
  purchaseType: "single" | "subscription";
  amount: number;
  beforeCheckId?: string;
  afterCheckId?: string;
  estimatedFinishDate?: string;
  status: "pending" | "paid" | "shipped" | "delivered";
  createdAt: string;
}

// ===== チャット =====
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProductIds?: string[];
  createdAt: string;
}

// ===== 診断フロー =====
export interface DiagnosisQuestion {
  id: string;
  text: string;
  yesNext: string | null; // null = 結果
  noNext: string | null;
  yesResult?: ConstitutionType;
  noResult?: ConstitutionType;
}

// ===== 定期チェックフォーム =====
export interface CheckFormData {
  fatigueLevel: number; // 1-10 slider
  sleepQuality: "good" | "normal" | "bad";
  mood: number; // 1-5
  appetite: "good" | "normal" | "bad";
  selectedSymptoms: string[];
  comparedToLast: "improved" | "same" | "worse";
}

export const SYMPTOM_OPTIONS = [
  "頭痛",
  "肩こり",
  "腰痛",
  "冷え性",
  "むくみ",
  "便秘",
  "下痢",
  "不眠",
  "イライラ",
  "不安感",
  "肌荒れ",
  "目の疲れ",
  "食欲不振",
  "倦怠感",
  "めまい",
  "動悸",
] as const;
