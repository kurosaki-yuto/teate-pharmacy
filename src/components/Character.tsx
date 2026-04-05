"use client";

import { motion } from "framer-motion";
import type { CharacterState } from "@/lib/types";
import {
  CONSTITUTION_LABELS,
  CONSTITUTION_COLORS,
  MOOD_LABELS,
  MOOD_EMOJIS,
} from "@/lib/types";

interface CharacterProps {
  character: CharacterState;
  size?: "sm" | "md" | "lg";
  showInfo?: boolean;
}

const sizeMap = { sm: 80, md: 140, lg: 200 };

const stageLabels = {
  1: "ベビー",
  2: "成長期",
  3: "完成体",
};

// キャラクターの表情を絵文字で表現（将来的には画像に差し替え）
const characterFaces: Record<string, string> = {
  "wood-1": "🌱",
  "wood-2": "🌿",
  "wood-3": "🌳",
  "fire-1": "🔥",
  "fire-2": "🌟",
  "fire-3": "☀️",
  "earth-1": "🍂",
  "earth-2": "🌾",
  "earth-3": "🏔️",
  "metal-1": "✨",
  "metal-2": "💎",
  "metal-3": "🪙",
  "water-1": "💧",
  "water-2": "🌊",
  "water-3": "🏞️",
};

function getBackgroundGradient(mood: CharacterState["mood"]): string {
  switch (mood) {
    case "excellent":
      return "from-yellow-100 to-emerald-100";
    case "good":
      return "from-green-50 to-blue-50";
    case "normal":
      return "from-gray-50 to-blue-50";
    case "poor":
      return "from-gray-100 to-purple-100";
    case "critical":
      return "from-red-50 to-gray-100";
  }
}

export default function Character({
  character,
  size = "md",
  showInfo = true,
}: CharacterProps) {
  const px = sizeMap[size];
  const face =
    characterFaces[`${character.type}-${character.stage}`] || "🌱";
  const bgGradient = getBackgroundGradient(character.mood);

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className={`relative flex items-center justify-center rounded-full bg-gradient-to-br ${bgGradient} shadow-lg`}
        style={{ width: px, height: px }}
        animate={{
          scale: character.mood === "excellent" ? [1, 1.05, 1] : [1, 0.98, 1],
        }}
        transition={{
          duration: character.mood === "excellent" ? 1.5 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span style={{ fontSize: px * 0.45 }}>{face}</span>
        {/* ムード表示 */}
        <span
          className="absolute -right-1 -top-1 text-lg"
          title={MOOD_LABELS[character.mood]}
        >
          {MOOD_EMOJIS[character.mood]}
        </span>
      </motion.div>

      {showInfo && (
        <div className="text-center">
          <p
            className="text-sm font-bold"
            style={{ color: CONSTITUTION_COLORS[character.type] }}
          >
            {CONSTITUTION_LABELS[character.type]}
          </p>
          <p className="text-xs text-gray-500">
            {stageLabels[character.stage]} ・ {MOOD_LABELS[character.mood]}
          </p>
          <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{
                width: `${Math.min(
                  (character.evolutionPoints /
                    (character.stage === 1
                      ? 100
                      : character.stage === 2
                        ? 500
                        : 1000)) *
                    100,
                  100
                )}%`,
              }}
            />
          </div>
          <p className="mt-0.5 text-[10px] text-gray-400">
            進化PT: {character.evolutionPoints}
          </p>
        </div>
      )}
    </div>
  );
}
