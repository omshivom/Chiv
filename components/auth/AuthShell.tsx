"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Shared chrome for the signup/login screens: safe-area top padding, optional
// step dots, title + subtitle, and a subtle fade-in.
export function AuthShell({
  title,
  subtitle,
  step,
  children,
}: {
  title: string;
  subtitle?: string;
  step?: 1 | 2 | 3;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="flex min-h-screen flex-col px-6 pb-8 pt-14"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {step && (
        <div className="mb-8 flex gap-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                n <= step ? "bg-gold" : "bg-border",
              )}
            />
          ))}
        </div>
      )}
      <h1 className="text-3xl font-bold tracking-tight text-navy">{title}</h1>
      {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
      <div className="mt-8 flex-1">{children}</div>
    </motion.div>
  );
}
