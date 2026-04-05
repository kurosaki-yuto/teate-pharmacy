"use client";

import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import ChatBubble from "@/components/ChatBubble";
import { Send, Loader2 } from "lucide-react";
import Link from "next/link";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    chatMessages,
    addChatMessage,
    constitution,
    diagnosisCompleted,
    healthChecks,
  } = useAppStore();

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages]);

  // 初回ウェルカムメッセージ
  useEffect(() => {
    if (chatMessages.length === 0 && diagnosisCompleted) {
      addChatMessage({
        role: "assistant",
        content:
          "こんにちは！手当薬局の住谷です。\n\n体調のこと、気になる症状、おすすめの漢方やサプリメントなど、何でもお気軽にご相談ください。\n\nあなたの体質や過去のチェック結果も参考にしながら、アドバイスさせていただきますね。",
      });
    }
  }, [diagnosisCompleted]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!diagnosisCompleted) {
    return (
      <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 px-6">
        <span className="text-4xl">🧑‍⚕️</span>
        <p className="text-sm text-gray-500">
          体質診断を済ませると、住谷さんAIに相談できます
        </p>
        <Link
          href="/diagnosis"
          className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white"
        >
          体質診断へ
        </Link>
      </div>
    );
  }

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    addChatMessage({ role: "user", content: text });
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          constitution,
          recentSymptoms:
            healthChecks[healthChecks.length - 1]?.symptoms || [],
          fatigueScore:
            healthChecks[healthChecks.length - 1]?.fatigueScore ?? null,
        }),
      });

      const data = await res.json();
      addChatMessage({
        role: "assistant",
        content: data.reply || "すみません、うまく応答できませんでした。",
        recommendedProductIds: data.recommendedProductIds,
      });
    } catch {
      addChatMessage({
        role: "assistant",
        content:
          "申し訳ありません、接続に問題が発生しました。もう一度お試しください。",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100dvh-64px)] flex-col">
      {/* ヘッダー */}
      <div className="border-b border-gray-100 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
            <span className="text-lg">🧑‍⚕️</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">住谷さんAI</p>
            <p className="text-[10px] text-gray-400">
              あなたの体質に合わせてアドバイスします
            </p>
          </div>
        </div>
      </div>

      {/* メッセージ一覧 */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
      >
        {chatMessages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Loader2 size={16} className="animate-spin" />
            考え中...
          </div>
        )}
      </div>

      {/* 入力 */}
      <div className="border-t border-gray-100 bg-white px-4 py-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && handleSend()}
            placeholder="症状や悩みを入力..."
            className="flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700 disabled:bg-gray-300"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
