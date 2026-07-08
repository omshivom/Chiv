import { cn } from "@/lib/utils";

// Shimmer skeleton (never spinners — PRD 4.4). Mirror the shape of real content.
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("shimmer rounded-lg", className)}
      {...props}
    />
  );
}
