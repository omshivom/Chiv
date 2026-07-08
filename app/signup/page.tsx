"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { ContinueAsJosh } from "@/components/auth/ContinueAsJosh";
import { cn } from "@/lib/utils";

// Signup step 1 (PRD 5.0.2). Any non-empty input passes — theatrical only.
export default function SignupStep1() {
  const router = useRouter();
  const [fields, setFields] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const set = (k: string, v: string) => setFields((f) => ({ ...f, [k]: v }));
  const valid = (k: keyof typeof fields) => fields[k].trim().length > 0;
  const allValid = valid("name") && valid("email") && valid("password");

  const inputs: { key: keyof typeof fields; label: string; type: string }[] = [
    { key: "name", label: "Full name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "password", label: "Password", type: "password" },
  ];

  return (
    <AuthShell title="Create your account" subtitle="Takes 30 seconds." step={1}>
      <div className="space-y-4">
        {inputs.map(({ key, label, type }) => {
          const isValid = valid(key);
          const showError = touched[key] && !isValid;
          return (
            <div key={key}>
              <label className="mb-1.5 block text-sm font-medium text-navy">
                {label}
              </label>
              <div className="relative">
                <input
                  type={type}
                  value={fields[key]}
                  onChange={(e) => set(key, e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, [key]: true }))}
                  className={cn(
                    "w-full rounded-xl border bg-surface px-4 py-3 pr-10 text-base text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/20",
                    showError
                      ? "border-red-400"
                      : isValid
                        ? "border-success"
                        : "border-border focus:border-gold",
                  )}
                />
                {isValid && (
                  <Check
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-success"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 space-y-4">
        <Button
          variant="gold"
          size="full"
          disabled={!allValid}
          onClick={() => router.push("/signup/preferences")}
        >
          Continue
        </Button>
        <p className="text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-navy">
            Sign in
          </Link>
        </p>
        <ContinueAsJosh variant="subtle" />
      </div>
    </AuthShell>
  );
}
