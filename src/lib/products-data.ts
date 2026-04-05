import type { Product } from "./types";

export const sampleProducts: Product[] = [
  // === 漢方薬 ===
  {
    id: "p1",
    name: "当帰芍薬散",
    category: "kampo",
    description:
      "血の巡りを改善し、冷え性やむくみ、肩こりなどに効果的な漢方薬です。女性の不調全般におすすめ。",
    price: 3800,
    trialPrice: 1980,
    targetConstitutions: ["water", "wood"],
    targetSymptoms: ["冷え性", "むくみ", "肩こり", "頭痛"],
    usageDurationDays: 30,
    imageUrl: "/products/toukishakuyakusan.webp",
    isActive: true,
  },
  {
    id: "p2",
    name: "補中益気湯",
    category: "kampo",
    description:
      "疲れやすい、食欲がない、気力が出ないなどの症状に。胃腸を元気にして全身のエネルギーを高めます。",
    price: 4200,
    trialPrice: 2200,
    targetConstitutions: ["earth"],
    targetSymptoms: ["倦怠感", "食欲不振"],
    usageDurationDays: 30,
    imageUrl: "/products/hochuekkito.webp",
    isActive: true,
  },
  {
    id: "p3",
    name: "加味逍遙散",
    category: "kampo",
    description:
      "ストレスによるイライラ、不安、不眠に。気の巡りを整え、心身のバランスを取り戻します。",
    price: 3600,
    trialPrice: 1880,
    targetConstitutions: ["wood", "fire"],
    targetSymptoms: ["イライラ", "不安感", "不眠", "頭痛"],
    usageDurationDays: 30,
    imageUrl: "/products/kamishoyosan.webp",
    isActive: true,
  },
  {
    id: "p4",
    name: "六味丸",
    category: "kampo",
    description:
      "腎を補い、腰痛やめまい、耳鳴りなどに効果的。加齢による体力低下にもおすすめです。",
    price: 4500,
    trialPrice: 2400,
    targetConstitutions: ["water"],
    targetSymptoms: ["腰痛", "めまい", "冷え性"],
    usageDurationDays: 30,
    imageUrl: "/products/rokumigan.webp",
    isActive: true,
  },
  // === サプリメント ===
  {
    id: "p5",
    name: "マルチビタミン＆ミネラル",
    category: "supplement",
    description:
      "毎日の栄養バランスをサポート。疲労回復に必要なビタミンB群を中心に配合。",
    price: 2800,
    trialPrice: 1480,
    targetConstitutions: ["earth", "metal", "wood", "fire", "water"],
    targetSymptoms: ["倦怠感", "肌荒れ", "食欲不振"],
    usageDurationDays: 30,
    imageUrl: "/products/multivitamin.webp",
    isActive: true,
  },
  {
    id: "p6",
    name: "鉄分＋葉酸サプリ",
    category: "supplement",
    description:
      "貧血気味の方や、めまい・立ちくらみが気になる方に。吸収の良いヘム鉄を使用。",
    price: 2200,
    trialPrice: 1200,
    targetConstitutions: ["wood", "fire"],
    targetSymptoms: ["めまい", "倦怠感", "頭痛"],
    usageDurationDays: 30,
    imageUrl: "/products/iron-supplement.webp",
    isActive: true,
  },
  // === 薬膳茶 ===
  {
    id: "p7",
    name: "温活ジンジャーブレンド茶",
    category: "tea",
    description:
      "生姜・なつめ・シナモンをブレンド。体を内側から温めて、冷え性やむくみにアプローチ。",
    price: 1800,
    trialPrice: 980,
    targetConstitutions: ["water", "earth"],
    targetSymptoms: ["冷え性", "むくみ"],
    usageDurationDays: 14,
    imageUrl: "/products/ginger-tea.webp",
    isActive: true,
  },
  {
    id: "p8",
    name: "リラックスカモミールブレンド茶",
    category: "tea",
    description:
      "カモミール・ラベンダー・パッションフラワーのブレンド。心を落ち着かせ、質の良い睡眠をサポート。",
    price: 1600,
    trialPrice: 880,
    targetConstitutions: ["fire", "wood"],
    targetSymptoms: ["不眠", "不安感", "イライラ"],
    usageDurationDays: 14,
    imageUrl: "/products/chamomile-tea.webp",
    isActive: true,
  },
  // === セルフケアグッズ ===
  {
    id: "p9",
    name: "温灸セット（初心者用）",
    category: "goods",
    description:
      "自宅で手軽にできるお灸セット。冷え・肩こり・腰痛のツボに。使い方ガイド付き。",
    price: 2800,
    trialPrice: 1500,
    targetConstitutions: ["water", "wood"],
    targetSymptoms: ["冷え性", "肩こり", "腰痛"],
    usageDurationDays: 60,
    imageUrl: "/products/moxa-set.webp",
    isActive: true,
  },
  {
    id: "p10",
    name: "ホットアイマスク（蒸気タイプ）",
    category: "goods",
    description:
      "目の疲れを温かい蒸気でじんわりほぐします。リラックスタイムにも。10枚入り。",
    price: 1200,
    trialPrice: 680,
    targetConstitutions: ["wood", "fire", "metal"],
    targetSymptoms: ["目の疲れ", "頭痛", "不眠"],
    usageDurationDays: 10,
    imageUrl: "/products/eye-mask.webp",
    isActive: true,
  },
];

/**
 * 体質タイプに合った商品を取得
 */
export function getRecommendedProducts(
  constitution: string,
  symptoms: string[] = []
): Product[] {
  return sampleProducts
    .filter((p) => p.isActive && p.targetConstitutions.includes(constitution as Product["targetConstitutions"][number]))
    .sort((a, b) => {
      // 症状との一致数でソート
      const aMatch = a.targetSymptoms.filter((s) =>
        symptoms.includes(s)
      ).length;
      const bMatch = b.targetSymptoms.filter((s) =>
        symptoms.includes(s)
      ).length;
      return bMatch - aMatch;
    });
}
