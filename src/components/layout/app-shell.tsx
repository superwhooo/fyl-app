import TopNav from "@/components/navigation/top-nav";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen flex-col overflow-hidden bg-black text-white">
      <TopNav />

      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </main>
  );
}