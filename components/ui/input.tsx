import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-navy placeholder:text-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
