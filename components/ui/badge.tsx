import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "navy" | "gold" | "success" | "muted";

const tones: Record<Tone, string> = {
  navy: "bg-navy/10 text-navy",
  gold: "bg-gold/20 text-[#8a5a1e]",
  success: "bg-success/10 text-success",
  muted: "bg-black/[0.05] text-muted",
};

export function Badge({
  tone = "navy",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
