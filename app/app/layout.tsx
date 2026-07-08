import { BottomNav } from "@/components/BottomNav";
import { DemoResetButton } from "@/components/DemoResetButton";
import { ToastProvider } from "@/components/ui/toast";

// Authed app shell: content area + fixed 5-tab bottom nav. Chat opens as a
// full-screen overlay on top of this, so the nav simply stays behind it.
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToastProvider>
      <div className="min-h-screen pb-24">{children}</div>
      <DemoResetButton />
      <BottomNav />
    </ToastProvider>
  );
}
