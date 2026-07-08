"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { ContinueAsJosh } from "@/components/auth/ContinueAsJosh";

// Login (PRD 5.0.5). Any input accepted; 400ms simulated auth spinner.
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const signIn = () => {
    setSigningIn(true);
    setTimeout(() => router.push("/app"), 400);
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue.">
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy">Email</label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy">
            Password
          </label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <Button variant="primary" size="full" onClick={signIn} disabled={signingIn}>
          {signingIn ? <Loader2 size={18} className="animate-spin" /> : "Sign in"}
        </Button>

        <div className="flex items-center justify-between text-sm">
          <button
            onClick={() => {
              setResetSent(false);
              setForgotOpen(true);
            }}
            className="text-muted hover:text-navy"
          >
            Forgot password?
          </button>
          <Link href="/signup" className="text-muted hover:text-navy">
            New here? <span className="font-semibold text-navy">Create an account</span>
          </Link>
        </div>

        <div className="border-t border-border pt-4">
          <ContinueAsJosh variant="prominent" />
        </div>
      </div>

      <Sheet open={forgotOpen} onOpenChange={setForgotOpen} title="Reset password">
        {resetSent ? (
          <div className="py-4 text-center">
            <p className="font-medium text-navy">Reset link sent</p>
            <p className="mt-1 text-sm text-muted">
              Check your inbox for a link to reset your password.
            </p>
            <Button
              variant="subtle"
              size="full"
              className="mt-6"
              onClick={() => setForgotOpen(false)}
            >
              Done
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted">
              Enter your email and we&apos;ll send you a reset link.
            </p>
            <Input type="email" placeholder="you@example.com" />
            <Button variant="gold" size="full" onClick={() => setResetSent(true)}>
              Send reset link
            </Button>
          </div>
        )}
      </Sheet>
    </AuthShell>
  );
}
