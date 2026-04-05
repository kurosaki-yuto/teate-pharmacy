import { NextRequest } from "next/server";
import { CONSTITUTION_LABELS, CONSTITUTION_DESCRIPTIONS } from "@/lib/types";
import type { ConstitutionType } from "@/lib/types";
import { sampleProducts } from "@/lib/products-data";

/**
 * 住谷さんAI チャットエンドポイント
 * 本番では GPT-4o 等の LLM API を使用。
 * MVP段階ではルールベースで応答を生成。
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      message,
      constitution,
      recentSymptoms,
      fatigueScore,
    }: {
      message: string;
      constitution: ConstitutionType | null;
      recentSymptoms: string[];
      fatigueScore: number | null;
    } = body;

    // キーワードマッチングでルールベース応答
    const reply = generateReply(
      message,
      constitution,
      recentSymptoms,
      fatigueScore
    );

    // 関連商品をレコメンド
    const recommendedProductIds = getRelatedProducts(
      message,
      constitution,
      recentSymptoms
    );

    return Response.json({
      reply,
      recommendedProductIds,
    });
  } catch {
    return Response.json(
      { reply: "申し訳ありません、エラーが発生しました。", recommendedProductIds: [] },
      { status: 500 }
    );
  }
}

function generateReply(
  message: string,
  constitution: ConstitutionType | null,
  symptoms: string[],
  fatigueScore: number | null
): string {
  const msg = message.toLowerCase();
  const constitutionInfo = constitution
    ? `\n\nちなみに、あなたは${CONSTITUTION_LABELS[constitution]}ですね。${CONSTITUTION_DESCRIPTIONS[constitution]}`
    : "";

  // 挨拶
  if (
    msg.includes("こんにちは") ||
    msg.includes("はじめまして") ||
    msg.includes("よろしく")
  ) {
    return `こんにちは！手当薬局の住谷です。お体の調子はいかがですか？${
      fatigueScore !== null
        ? `\n\n最近のチェックでは疲労度${fatigueScore}点でしたね。`
        : ""
    }\n\n気になる症状があれば、お気軽にご相談ください。`;
  }

  // 肩こり
  if (msg.includes("肩こり") || msg.includes("肩が") || msg.includes("首")) {
    return `肩こりでお悩みなんですね。いくつかお聞きしてもよいですか？\n\n1. 肩こりは首の付け根あたりですか？それとも肩全体がズーンと重い感じ？\n2. デスクワークが多いですか？\n3. 冷えは気になりますか？\n\nこれらによって、おすすめが変わってきます。${constitutionInfo}`;
  }

  // 冷え
  if (msg.includes("冷え") || msg.includes("寒い") || msg.includes("冷た")) {
    return `冷えが気になるんですね。\n\n冷えは「万病のもと」と言われています。特に手足の末端が冷える場合は、血の巡りを改善することが大切です。\n\n温活ジンジャーブレンド茶や、温灸セットがおすすめですよ。体を内側から温めましょう。${constitutionInfo}`;
  }

  // 睡眠
  if (
    msg.includes("眠れ") ||
    msg.includes("不眠") ||
    msg.includes("睡眠") ||
    msg.includes("寝つき")
  ) {
    return `睡眠のお悩みですね。\n\n質の良い睡眠のためには、就寝前のリラックスが大切です。\n\n・カモミールティーを寝る前に飲む\n・お灸で足のツボを温める\n・スマホは1時間前からオフに\n\nリラックスカモミールブレンド茶は、心を落ち着かせる効果が期待できますよ。${constitutionInfo}`;
  }

  // 疲れ
  if (
    msg.includes("疲れ") ||
    msg.includes("だるい") ||
    msg.includes("倦怠") ||
    msg.includes("エネルギー")
  ) {
    return `お疲れが溜まっているんですね。\n\n${
      fatigueScore !== null && fatigueScore > 60
        ? "最近のチェックでも疲労度が高めでしたね。無理は禁物ですよ。\n\n"
        : ""
    }疲れの原因は様々ですが、まずは胃腸を整えることが大切です。\n\n補中益気湯は「気」を補う漢方薬で、慢性的な疲労におすすめです。マルチビタミン&ミネラルで栄養を補うのも効果的ですよ。${constitutionInfo}`;
  }

  // ストレス・イライラ
  if (
    msg.includes("ストレス") ||
    msg.includes("イライラ") ||
    msg.includes("不安")
  ) {
    return `ストレスを感じているんですね。\n\n気の巡りが滞ると、イライラや不安が出やすくなります。\n\n加味逍遙散は、ストレスによる心身の不調に広く使われる漢方薬です。リラックスカモミールブレンド茶と合わせると、より効果的ですよ。\n\n深呼吸やストレッチも日常に取り入れてみてくださいね。${constitutionInfo}`;
  }

  // 肌荒れ
  if (msg.includes("肌荒れ") || msg.includes("肌") || msg.includes("乾燥")) {
    return `肌のお悩みですね。\n\n肌は体の内側の状態を映す鏡と言われています。\n\n肺の働きを整え、体を潤すケアが大切です。マルチビタミン&ミネラルで内側からの栄養補給もおすすめですよ。${constitutionInfo}`;
  }

  // おすすめ商品
  if (
    msg.includes("おすすめ") ||
    msg.includes("何がいい") ||
    msg.includes("商品")
  ) {
    const recs = constitution
      ? sampleProducts
          .filter((p) => p.targetConstitutions.includes(constitution))
          .slice(0, 3)
      : sampleProducts.slice(0, 3);

    return `${
      constitution
        ? `${CONSTITUTION_LABELS[constitution]}のあなたには、こちらがおすすめです：\n\n`
        : "人気の商品をご紹介しますね：\n\n"
    }${recs.map((p, i) => `${i + 1}. ${p.name}（${p.trialPrice ? `お試し${p.trialPrice.toLocaleString()}円` : `${p.price.toLocaleString()}円`}）\n   ${p.description.slice(0, 40)}...`).join("\n\n")}\n\nショップページで詳しくご覧いただけますよ。`;
  }

  // デフォルト
  return `ありがとうございます。\n\n${
    symptoms.length > 0
      ? `最近は${symptoms.slice(0, 3).join("、")}などの症状があるようですね。\n\n`
      : ""
  }もう少し詳しくお聞かせいただけますか？例えば：\n\n・どんな症状が気になりますか？\n・いつ頃から気になり始めましたか？\n・日常生活で困っていることはありますか？\n\nお気軽にお話しください。${constitutionInfo}`;
}

function getRelatedProducts(
  message: string,
  constitution: ConstitutionType | null,
  symptoms: string[]
): string[] {
  const msg = message.toLowerCase();
  const allKeywords = [
    ...symptoms,
    ...(msg.includes("肩こり") ? ["肩こり"] : []),
    ...(msg.includes("冷え") ? ["冷え性"] : []),
    ...(msg.includes("眠") || msg.includes("睡眠") ? ["不眠"] : []),
    ...(msg.includes("疲れ") ? ["倦怠感"] : []),
    ...(msg.includes("ストレス") || msg.includes("イライラ")
      ? ["イライラ"]
      : []),
  ];

  return sampleProducts
    .filter(
      (p) =>
        p.isActive &&
        (p.targetSymptoms.some((s) => allKeywords.includes(s)) ||
          (constitution && p.targetConstitutions.includes(constitution)))
    )
    .slice(0, 3)
    .map((p) => p.id);
}
