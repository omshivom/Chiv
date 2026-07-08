import * as React from "react";
import { cn } from "@/lib/utils";

// Cards per PRD 4.3: rounded-2xl, white, hairline border, soft shadow. p-4 inside.
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border border-border bg-surface p-4 shadow-sm",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

export { Card };
