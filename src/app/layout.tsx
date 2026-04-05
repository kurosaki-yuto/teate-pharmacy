import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "手当薬局 - あなたの疲れに寄り添う",
  description:
    "疲労度チェックと体質診断で、あなたに合った漢方・サプリメントをおすすめ。キャラクターと一緒に健康管理。",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "手当薬局",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#059669",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-dvh bg-gray-50">{children}</body>
    </html>
  );
}
