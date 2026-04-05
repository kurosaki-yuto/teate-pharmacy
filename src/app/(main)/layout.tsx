import BottomNav from "@/components/BottomNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-lg min-h-dvh bg-white">
      <main className="safe-bottom">{children}</main>
      <BottomNav />
    </div>
  );
}
