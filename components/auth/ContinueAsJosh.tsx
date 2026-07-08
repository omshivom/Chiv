"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// The demo-mode shortcut required on every auth screen (PRD 1.4). Skips straight
// to the populated Home screen. "prominent" = a full button (login), "subtle" =
// a muted text link (landing / signup).
export function ContinueAsJosh({
  variant = "prominent",
  className,
}: {
  variant?: "prominent" | "subtle";
  className?: string;
}) {
  const router = useRouter();

  if (variant === "subtle") {
    return (
      <button
        onClick={() => router.push("/app")}
        className={cn(
          "mx-auto flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-navy",
          className,
        )}
      >
        Continue as Josh (demo mode)
        <ArrowRight size={14} />
      </button>
    );
  }

  return (
    <Button
      variant="gold"
      size="full"
      onClick={() => router.push("/app")}
      className={className}
    >
      Continue as Josh (demo mode)
    </Button>
  );
}
